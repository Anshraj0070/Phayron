'use client'

import { useState } from 'react'
import { Banknote, CheckCircle2, LoaderCircle } from 'lucide-react'
import { formatPrice, INDIAN_STATES } from '@/lib/store-config'
import { CouponBox, PriceBreakdown } from './cart-drawer'
import { Modal } from './overlay'
import { Field, inputClass, PrimaryButton } from './primitives'
import { displayAmount, getProduct as getProductSafe, useStore, type CustomerDetails, type PlacedOrder } from './store-provider'

const emptyCustomer: CustomerDetails = { name: '', mobile: '', email: '', street: '', city: '', state: '', pincode: '' }

function OrderConfirmation({ order, onClose }: { order: PlacedOrder; onClose: () => void }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <CheckCircle2 className="size-10 text-foreground" aria-hidden="true" />
        <p className="text-lg font-semibold text-foreground">Order placed successfully</p>
        <p className="text-sm text-muted-foreground">
          Order ID <span className="font-semibold text-foreground">#{order.id}</span>
        </p>
      </div>

      <div className="rounded-lg bg-card p-4">
        <ul className="flex flex-col gap-2 border-b pb-3 text-sm">
          {order.items.map((i) => (
            <li key={i.key} className="flex justify-between gap-4">
              <span className="text-foreground">
                {i.product.title} <span className="text-muted-foreground">· {i.option} × {i.qty}</span>
              </span>
              <span className="shrink-0 tabular-nums text-foreground">{formatPrice(i.product.price)}</span>
            </li>
          ))}
        </ul>
        <div className="pt-3">
          <PriceBreakdown totals={order.totals} coupon={order.totals.couponRate ? 'Coupon' : null} />
        </div>
      </div>

      <div className="grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <p className="mb-1 font-medium text-foreground">Delivering to</p>
          <p className="leading-relaxed text-muted-foreground">
            {order.customer.name}
            <br />
            {order.customer.street}
            <br />
            {order.customer.city}, {order.customer.state} - {order.customer.pincode}
            <br />
            {order.customer.mobile}
          </p>
        </div>
        <div>
          <p className="mb-1 font-medium text-foreground">Payment</p>
          <p className="text-muted-foreground">Cash on Delivery</p>
        </div>
      </div>

      <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-center">
        <p className="text-sm font-semibold text-foreground">Your order will arrive within 7 to 10 days.</p>
        <p className="mt-1 text-xs text-muted-foreground">We&apos;ll keep you updated as your order makes its way to you.</p>
      </div>
      <button type="button" onClick={onClose} className="text-sm text-muted-foreground underline underline-offset-2 hover:opacity-70">
        Continue shopping
      </button>
    </div>
  )
}

export function CheckoutModal() {
  const { checkoutOpen, closeCheckout, cart, totals, coupon, placeOrder, clearCart, cartCount } = useStore()
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer)
  const [order, setOrder] = useState<PlacedOrder | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submitOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          coupon,
          items: cart.map(({ productId, option, qty }) => ({ productId, option, qty })),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.orderId) throw new Error(data.error ?? 'Could not place your order. Please try again.')
      const placed = placeOrder({ id: data.orderId, customer, payment: 'cod' })
      clearCart()
      setOrder(placed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place your order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const set = (key: keyof CustomerDetails) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setCustomer((c) => ({ ...c, [key]: e.target.value }))

  const handleClose = () => {
    closeCheckout()
    if (order) {
      setOrder(null)
      setCustomer(emptyCustomer)
    }
  }

  return (
    <Modal open={checkoutOpen} onClose={handleClose} title={order ? 'Order Confirmation' : 'Checkout'} className="sm:max-w-3xl">
      {order ? (
        <OrderConfirmation order={order} onClose={handleClose} />
      ) : cart.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Your cart is empty.</p>
      ) : (
        <form onSubmit={submitOrder} className="grid gap-8 md:grid-cols-5">
          <div className="flex flex-col gap-6 md:col-span-3">
            <fieldset className="flex flex-col gap-4">
              <legend className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">Customer Details</legend>
              <Field label="Full Name" htmlFor="co-name">
                <input id="co-name" required autoComplete="name" value={customer.name} onChange={set('name')} className={inputClass} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Mobile / WhatsApp Number" htmlFor="co-mobile">
                  <input
                    id="co-mobile"
                    required
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit mobile number"
                    maxLength={10}
                    value={customer.mobile}
                    onChange={set('mobile')}
                    placeholder="10-digit number"
                    className={inputClass}
                  />
                </Field>
                <Field label="Email" htmlFor="co-email" optional>
                  <input id="co-email" type="email" autoComplete="email" value={customer.email} onChange={set('email')} className={inputClass} />
                </Field>
              </div>
              <Field label="Street Address" htmlFor="co-street">
                <input
                  id="co-street"
                  required
                  autoComplete="street-address"
                  value={customer.street}
                  onChange={set('street')}
                  placeholder="House no., building, street, area"
                  className={inputClass}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="City" htmlFor="co-city">
                  <input id="co-city" required autoComplete="address-level2" value={customer.city} onChange={set('city')} className={inputClass} />
                </Field>
                <Field label="State" htmlFor="co-state">
                  <select id="co-state" required autoComplete="address-level1" value={customer.state} onChange={set('state')} className={inputClass}>
                    <option value="" disabled>
                      Select
                    </option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Pincode" htmlFor="co-pin">
                  <input
                    id="co-pin"
                    required
                    inputMode="numeric"
                    autoComplete="postal-code"
                    pattern="[1-9][0-9]{5}"
                    title="Enter a valid 6-digit pincode"
                    maxLength={6}
                    value={customer.pincode}
                    onChange={set('pincode')}
                    className={inputClass}
                  />
                </Field>
              </div>
            </fieldset>

            <section aria-labelledby="co-payment-heading" className="flex flex-col gap-3">
              <h3 id="co-payment-heading" className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Payment Method
              </h3>
              <div className="flex items-start gap-3 rounded-lg border border-primary bg-card p-4">
                <Banknote className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">Cash on Delivery (COD)</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    Pay {displayAmount(totals.total, totals.hasUnpriced)} in cash when your order arrives.
                  </span>
                </span>
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-4 md:col-span-2">
            <div className="flex flex-col gap-4 rounded-lg bg-card p-4 md:sticky md:top-0">
              <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Order Summary ({cartCount})</p>
              <ul className="flex flex-col gap-2 border-b pb-3 text-sm">
                {cart.map((i) => (
                  <CheckoutLine key={i.key} productId={i.productId} option={i.option} qty={i.qty} />
                ))}
              </ul>
              <CouponBox />
              <PriceBreakdown totals={totals} coupon={coupon} />
              {error && (
                <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}
              <PrimaryButton type="submit" disabled={submitting} className="w-full py-3">
                {submitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Placing Order…' : 'Place Order'}
              </PrimaryButton>
            </div>
          </aside>
        </form>
      )}
    </Modal>
  )
}

function CheckoutLine({ productId, option, qty }: { productId: string; option: string; qty: number }) {
  const product = getProductSafe(productId)
  if (!product) return null
  return (
    <li className="flex justify-between gap-3">
      <span className="text-foreground">
        {product.title} <span className="text-muted-foreground">· {option} × {qty}</span>
      </span>
      <span className="shrink-0 tabular-nums text-foreground">{formatPrice(product.price)}</span>
    </li>
  )
}
