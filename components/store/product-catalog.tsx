'use client'

import { useMemo, useState } from 'react'
import { CATEGORY_FILTERS, PRODUCTS } from '@/lib/store-config'
import { cn } from '@/lib/utils'
import { ProductCard } from './product-card'
import { useStore } from './store-provider'

type SortKey = 'featured' | 'price-asc' | 'price-desc'

export function ProductCatalog() {
  const { category, setCategory, search, setSearch, wishlist, wishlistOnly, setWishlistOnly } = useStore()
  const [sort, setSort] = useState<SortKey>('featured')

  const products = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = PRODUCTS.filter((p) => {
      if (wishlistOnly && !wishlist.includes(p.id)) return false
      if (category !== 'all' && p.category !== category) return false
      if (q && !`${p.title} ${p.options.join(' ')} ${p.category}`.toLowerCase().includes(q)) return false
      return true
    })
    if (sort === 'featured') return list
    return [...list].sort((a, b) => {
      const diff = (a.price ?? 0) - (b.price ?? 0)
      return sort === 'price-asc' ? diff : -diff
    })
  }, [category, search, sort, wishlist, wishlistOnly])

  return (
    <section id="catalog" aria-labelledby="catalog-heading" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-14 md:px-6 md:py-20">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 id="catalog-heading" className="text-2xl font-bold tracking-tight text-foreground">
            {wishlistOnly ? 'Your Wishlist' : 'Shop the Collection'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? 'product' : 'products'}
            {search && (
              <>
                {' '}
                for &ldquo;{search}&rdquo;{' '}
                <button type="button" onClick={() => setSearch('')} className="underline underline-offset-2 hover:opacity-70">
                  Clear
                </button>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {CATEGORY_FILTERS.map((c) => {
              const active = category === c.value && !wishlistOnly
              return (
                <button
                  key={c.value}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setCategory(c.value)
                    setWishlistOnly(false)
                  }}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors',
                    active ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground hover:border-foreground/40',
                  )}
                >
                  {c.label}
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm text-muted-foreground">
              Sort By
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-md border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:border-ring focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="rounded-lg bg-card px-6 py-16 text-center">
            <p className="font-medium text-foreground">
              {wishlistOnly ? 'No saved items yet.' : 'No products match your search.'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {wishlistOnly ? 'Tap the heart on any product to save it here.' : 'Try a different keyword or category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
