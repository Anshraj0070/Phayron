'use client'

import { Heart, Search, ShoppingBag } from 'lucide-react'
import { CATEGORY_FILTERS, STORE, type CategoryFilter } from '@/lib/store-config'
import { cn } from '@/lib/utils'
import { useStore } from './store-provider'

function scrollToCatalog() {
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function AnnouncementBar() {
  return (
    <div className="bg-primary px-4 py-2 text-center text-xs font-medium tracking-wide text-primary-foreground">
      {STORE.announcement}
    </div>
  )
}

export function SiteHeader() {
  const { cartCount, wishlist, setCartOpen, category, setCategory, search, setSearch, setTrackTab, wishlistOnly, setWishlistOnly } =
    useStore()

  const goToCategory = (value: CategoryFilter) => {
    setCategory(value)
    setWishlistOnly(false)
    scrollToCatalog()
  }

  const searchInput = (id: string) => (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) scrollToCatalog()
        }}
        placeholder="Search products"
        className="w-full rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:bg-background focus:outline-none"
      />
    </div>
  )

  const navItems = (
    <>
      {CATEGORY_FILTERS.map((c) => (
        <button
          key={c.value}
          type="button"
          onClick={() => goToCategory(c.value)}
          className={cn(
            'shrink-0 whitespace-nowrap text-sm transition-opacity hover:opacity-70',
            category === c.value && !wishlistOnly ? 'font-semibold text-foreground' : 'text-muted-foreground',
          )}
        >
          {c.navLabel}
        </button>
      ))}
      <button
        type="button"
        onClick={() => setTrackTab('return')}
        className="shrink-0 whitespace-nowrap text-sm text-muted-foreground transition-opacity hover:opacity-70"
      >
        Return
      </button>
    </>
  )

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 md:px-6">
        <a href="#top" className="shrink-0 text-base font-bold tracking-tight text-foreground">
          {STORE.name}
        </a>

        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center gap-6 lg:flex">
          {navItems}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <div className="hidden w-56 md:block">{searchInput('search-desktop')}</div>
          <button
            type="button"
            onClick={() => {
              setWishlistOnly(!wishlistOnly)
              scrollToCatalog()
            }}
            aria-pressed={wishlistOnly}
            className="relative rounded-md p-2 text-foreground transition-opacity hover:opacity-70"
            aria-label={`Wishlist, ${wishlist.length} saved items`}
          >
            <Heart className={cn('size-5', wishlistOnly && 'fill-current')} />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {wishlist.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-md p-2 text-foreground transition-opacity hover:opacity-70"
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingBag className="size-5" />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-4 pb-3 lg:hidden">
        <div className="md:hidden">{searchInput('search-mobile')}</div>
        <nav aria-label="Categories" className="-mx-4 flex gap-5 overflow-x-auto px-4 [scrollbar-width:none]">
          {navItems}
        </nav>
      </div>
    </header>
  )
}
