import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { orders } from '@/lib/db/schema'
import { computeTotals, findProduct, type OrderLine } from '@/lib/order-pricing'
import { cleanText, makeId, sendToSheet } from '@/lib/sheet-webhook'
import { COUPONS, formatPrice, INDIAN_STATES } from '@/lib/store-config'

const MAX_QTY_PER_PRODUCT = 20
const MAX_TOTAL_QTY = 50

function bad(message: string) {
  return NextResponse.json({ error: message }, { status: 400 })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return bad('Invalid request.')
  }

  const c = (body.customer ?? {}) as Record<string, unknown>
  const customer = {
    name: cleanText(c.name, 100),
    mobile: cleanText(c.mobile, 10),
    email: cleanText(c.email, 120),
    street: cleanText(c.street, 300),
    city: cleanText(c.city, 100),
    state: cleanText(c.state, 60),
    pincode: cleanText(c.pincode, 6),
  }
  if (!customer.name) return bad('Please enter your name.')
  if (!/^[6-9]\d{9}$/.test(customer.mobile)) return bad('Please enter a valid 10-digit mobile number.')
  if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) return bad('Please enter a valid email.')
  if (!customer.street || !customer.city) return bad('Please enter your full address.')
  if (!INDIAN_STATES.includes(customer.state)) return bad('Please select your state.')
  if (!/^[1-9]\d{5}$/.test(customer.pincode)) return bad('Please enter a valid 6-digit pincode.')

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 30) return bad('Your cart is empty.')

  const lines: OrderLine[] = []
  const perProduct = new Map<string, number>()
  for (const raw of body.items as Record<string, unknown>[]) {
    const productId = typeof raw?.productId === 'string' ? raw.productId : ''
    const option = typeof raw?.option === 'string' ? raw.option : ''
    const qty = raw?.qty
    const product = findProduct(productId)
    if (!product || !product.options.includes(option)) return bad('An item in your cart is no longer available.')
    if (typeof qty !== 'number' || !Number.isInteger(qty) || qty < 1) return bad('Invalid quantity.')
    perProduct.set(productId, (perProduct.get(productId) ?? 0) + qty)
    lines.push({ productId, option, qty })
  }
  if ([...perProduct.values()].some((q) => q > MAX_QTY_PER_PRODUCT)) {
    return bad(`Maximum ${MAX_QTY_PER_PRODUCT} units per product.`)
  }
  if (lines.reduce((s, l) => s + l.qty, 0) > MAX_TOTAL_QTY) return bad(`Maximum ${MAX_TOTAL_QTY} items per order.`)

  const couponInput = typeof body.coupon === 'string' ? body.coupon.trim().toUpperCase() : ''
  const coupon = couponInput && COUPONS[couponInput] !== undefined ? couponInput : null
  const totals = computeTotals(lines, coupon)
  const money = (n: number) => (totals.hasUnpriced ? 'price not set' : n)

  const orderId = makeId('GYM')
  const priced = !totals.hasUnpriced
  try {
    await db.insert(orders).values({
      id: orderId,
      customerName: customer.name,
      mobile: customer.mobile,
      email: customer.email || null,
      street: customer.street,
      city: customer.city,
      state: customer.state,
      pincode: customer.pincode,
      items: lines.map((l) => {
        const p = findProduct(l.productId)!
        return { title: p.title, optionLabel: p.optionLabel, option: l.option, qty: l.qty, price: p.price }
      }),
      coupon,
      subtotal: priced ? totals.subtotal : null,
      discount: priced ? totals.discount : 0,
      shipping: totals.freeShipping ? 0 : totals.shipping,
      total: priced ? totals.total : null,
    })
  } catch (error) {
    console.error('Order save failed:', error)
    return NextResponse.json(
      { error: 'We could not place your order right now. Please try again or order on WhatsApp.' },
      { status: 502 },
    )
  }

  try {
    await sendToSheet({
      type: 'order',
      orderId,
      placedAt: new Date().toISOString(),
      customer,
      items: lines.map((l) => {
        const p = findProduct(l.productId)!
        return { title: p.title, optionLabel: p.optionLabel, option: l.option, qty: l.qty, price: formatPrice(p.price) }
      }),
      coupon: coupon ?? '',
      subtotal: money(totals.subtotal),
      discount: money(totals.discount),
      shipping: totals.freeShipping ? 'Free' : totals.shipping === null ? 'not set' : totals.shipping,
      total: money(totals.total),
      payment: 'Cash on Delivery',
    })
  } catch (error) {
    console.error('Google Sheet copy failed (order is saved in the database):', error)
  }
  return NextResponse.json({ orderId, saved: true })
}
