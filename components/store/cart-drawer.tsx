'use client'

import { useState } from 'react'
import { ShoppingBag, X } from 'lucide-react'
import { formatPrice, STORE } from '@/lib/store-config'
import { Drawer } from './overlay'
import { ImagePlaceholder, inputClass, PrimaryButton, QtyStepper } from './primitives'
import { displayAmount, getProduct, useStore, type CartTotals } from './store-provider'

export function PriceBreakdown({ totals, coupon }: { totals: CartTotals; coupon: string | null }) {
  const shippingLabel =
    totals.shipping === null ? '₹XX' : totals.shipping === 0 ? '₹0' : `₹${totals.shipping.toLocaleString('en-IN')}`

  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Item Subtotal</dt>
        <dd className="tabular-nums text-foreground">{displayAmount(totals.subtotal, totals.hasUnpriced)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-muted-foreground">Shipping Fee</dt>
        <dd className="tabular-nums text-foreground">{totals.freeShipping ? 'Free' : shippingLabel}</dd>
      </div>
      {coupon && (
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Discount ({coupon})</dt>
          <dd className="tabular-nums text-foreground">
            {totals.hasUnpriced ? `−${Math.round(totals.couponRate * 100)}%` : `−₹${totals.discount.toLocaleString('en-IN')}`}
          </dd>
        </div>
      )}
      <div className="mt-1 flex justify-between border-t pt-3 text-base font-semibold">
        <dt className="text-foreground">Grand Total</dt>
        <dd className="tabular-nums text-foreground">{displayAmount(totals.total, totals.hasUnpriced)}</dd>
      </div>
    </dl>
  )
}

export function CouponBox() {
  const { coupon, applyCoupon, removeCoupon } = useStore()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  if (coupon) {
    return (
      <div className="flex items-center justify-between rounded-md bg-card px-3 py-2 text-sm">
        <span className="text-foreground">
          <span className="font-semibold">{coupon}</span> applied
        </span>
        <button type="button" onClick={removeCoupon} className="text-muted-foreground underline underline-offset-2 hover:opacity-70">
          Remove
        </button>
      </div>
    )
  }

  const submit = () => {
    if (!code.trim()) return
    if (applyCoupon(code)) {
      setCode('')
      setError('')
    } else setError('Invalid coupon code.')
  }

  // Rendered inside the checkout <form>, so this must not be a nested form.
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="coupon" className="text-sm font-medium text-foreground">
        Promo / Coupon Code
      </label>
      <div className="flex gap-2">
        <input
          id="coupon"
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return
            e.preventDefault()
            submit()
          }}
          placeholder="e.g. FIRST10"
          className={`${inputClass} uppercase`}
          aria-invalid={!!error}
          aria-describedby={error ? 'coupon-error' : undefined}
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-md border border-primary px-4 text-sm font-medium text-primary transition-opacity hover:opacity-70"
        >
          Apply
        </button>
      </div>
      {error && (
        <p id="coupon-error" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, totals, coupon, openCheckout, cartCount } = useStore()
  const remaining = STORE.freeShippingThreshold - totals.subtotal

  return (
    <Drawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title={`Your Cart (${cartCount})`}
      footer={
        cart.length > 0 ? (
          <div className="flex flex-col gap-4">
            <PriceBreakdown totals={totals} coupon={coupon} />
            <PrimaryButton type="button" onClick={openCheckout} className="w-full py-3">
              Proceed to Checkout
            </PrimaryButton>
          </div>
        ) : undefined
      }
    >
      {cart.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
          <ShoppingBag className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="font-medium text-foreground">Your cart is empty</p>
          <button
            type="button"
            onClick={() => {
              setCartOpen(false)
              document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="text-sm text-muted-foreground underline underline-offset-2 hover:opacity-70"
          >
            Continue shopping
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {!totals.hasUnpriced && remaining > 0 && (
            <p className="rounded-md bg-card px-3 py-2 text-xs text-muted-foreground">
              Add ₹{remaining.toLocaleString('en-IN')} more for free shipping.
            </p>
          )}
          <ul className="flex flex-col divide-y">
            {cart.map((item) => {
              const product = getProduct(item.productId)
              if (!product) return null
              return (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <ImagePlaceholder compact className="w-20 shrink-0" />
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium leading-snug text-foreground">{product.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {product.optionLabel}: {item.option}
                        </p>
                      </div>
                      <p className="text-sm font-medium tabular-nums text-foreground">{formatPrice(product.price)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <QtyStepper value={item.qty} onChange={(q) => updateQty(item.key, q)} />
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-opacity hover:opacity-70"
                        aria-label={`Remove ${product.title} (${item.option})`}
                      >
                        <X className="size-3.5" aria-hidden="true" /> Remove
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
          <CouponBox />
        </div>
      )}
    </Drawer>
  )
}
