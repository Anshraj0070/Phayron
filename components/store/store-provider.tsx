'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { computeTotals, findProduct, type CartTotals } from '@/lib/order-pricing'
import { COUPONS, type CategoryFilter, type Product } from '@/lib/store-config'

export type CartItem = {
  key: string
  productId: string
  option: string
  qty: number
}

export type CustomerDetails = {
  name: string
  mobile: string
  email: string
  street: string
  city: string
  state: string
  pincode: string
}

export type PlacedOrder = {
  id: string
  items: (CartItem & { product: Product })[]
  customer: CustomerDetails
  payment: 'cod'
  totals: CartTotals
  placedAt: Date
}

export type { CartTotals }

export type PolicyKey = 'privacy' | 'terms' | 'returns' | 'about' | 'cancellation' | 'seller' | 'grievance'
export type TrackTab = 'track' | 'return'

type StoreContextValue = {
  cart: CartItem[]
  cartCount: number
  wishlist: string[]
  addToCart: (productId: string, option: string, qty?: number) => void
  updateQty: (key: string, qty: number) => void
  removeFromCart: (key: string) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  coupon: string | null
  applyCoupon: (code: string) => boolean
  removeCoupon: () => void
  totals: CartTotals
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  checkoutOpen: boolean
  openCheckout: () => void
  closeCheckout: () => void
  buyNow: (productId: string, option: string, qty?: number) => void
  quickViewId: string | null
  setQuickViewId: (id: string | null) => void
  trackTab: TrackTab | null
  setTrackTab: (tab: TrackTab | null) => void
  policy: PolicyKey | null
  setPolicy: (p: PolicyKey | null) => void
  category: CategoryFilter
  setCategory: (c: CategoryFilter) => void
  search: string
  setSearch: (q: string) => void
  wishlistOnly: boolean
  setWishlistOnly: (v: boolean) => void
  orders: PlacedOrder[]
  placeOrder: (data: Omit<PlacedOrder, 'items' | 'totals' | 'placedAt'>) => PlacedOrder
}

const StoreContext = createContext<StoreContextValue | null>(null)

export const getProduct = findProduct

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [coupon, setCoupon] = useState<string | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [quickViewId, setQuickViewId] = useState<string | null>(null)
  const [trackTab, setTrackTab] = useState<TrackTab | null>(null)
  const [policy, setPolicy] = useState<PolicyKey | null>(null)
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [search, setSearch] = useState('')
  const [wishlistOnly, setWishlistOnly] = useState(false)
  const [orders, setOrders] = useState<PlacedOrder[]>([])

  const addToCart = useCallback((productId: string, option: string, qty = 1) => {
    const key = `${productId}__${option}`
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 20) } : i))
      }
      return [...prev, { key, productId, option, qty }]
    })
  }, [])

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 20) } : i)),
    )
  }, [])

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setCoupon(null)
  }, [])

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }, [])

  const applyCoupon = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase()
    if (COUPONS[normalized] !== undefined) {
      setCoupon(normalized)
      return true
    }
    return false
  }, [])

  const totals = useMemo<CartTotals>(() => computeTotals(cart, coupon), [cart, coupon])

  const openCheckout = useCallback(() => {
    setCartOpen(false)
    setQuickViewId(null)
    setCheckoutOpen(true)
  }, [])

  const buyNow = useCallback(
    (productId: string, option: string, qty = 1) => {
      addToCart(productId, option, qty)
      openCheckout()
    },
    [addToCart, openCheckout],
  )

  const placeOrder = useCallback<StoreContextValue['placeOrder']>(
    (data) => {
      const order: PlacedOrder = {
        ...data,
        items: cart.flatMap((i) => {
          const product = getProduct(i.productId)
          return product ? [{ ...i, product }] : []
        }),
        totals,
        placedAt: new Date(),
      }
      setOrders((prev) => [order, ...prev])
      return order
    },
    [cart, totals],
  )

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  const value: StoreContextValue = {
    cart,
    cartCount,
    wishlist,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    coupon,
    applyCoupon,
    removeCoupon: () => setCoupon(null),
    totals,
    cartOpen,
    setCartOpen,
    checkoutOpen,
    openCheckout,
    closeCheckout: () => setCheckoutOpen(false),
    buyNow,
    quickViewId,
    setQuickViewId,
    trackTab,
    setTrackTab,
    policy,
    setPolicy,
    category,
    setCategory,
    search,
    setSearch,
    wishlistOnly,
    setWishlistOnly,
    orders,
    placeOrder,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function displayAmount(value: number, hasUnpriced: boolean) {
  if (hasUnpriced) return '₹ 000'
  return `₹${value.toLocaleString('en-IN')}`
}
