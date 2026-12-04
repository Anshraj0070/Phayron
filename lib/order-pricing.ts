import { COUPONS, PRODUCTS, STORE } from './store-config'

export type CartTotals = {
  subtotal: number
  shipping: number | null
  discount: number
  total: number
  hasUnpriced: boolean
  freeShipping: boolean
  couponRate: number
}

export type OrderLine = { productId: string; option: string; qty: number }

export function findProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id)
}

export function computeTotals(lines: OrderLine[], coupon: string | null): CartTotals {
  let subtotal = 0
  let hasUnpriced = false
  for (const line of lines) {
    const product = findProduct(line.productId)
    if (!product) continue
    if (product.price === null) hasUnpriced = true
    else subtotal += product.price * line.qty
  }
  const couponRate = coupon ? (COUPONS[coupon] ?? 0) : 0
  const discount = Math.round(subtotal * couponRate)
  const freeShipping = subtotal >= STORE.freeShippingThreshold
  const shipping = lines.length === 0 || freeShipping ? 0 : STORE.shippingFee
  const total = subtotal - discount + (shipping ?? 0)
  return { subtotal, shipping, discount, total, hasUnpriced, freeShipping, couponRate }
}
