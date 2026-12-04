'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Check, Heart } from 'lucide-react'
import { formatPrice, type Product } from '@/lib/store-config'
import { cn } from '@/lib/utils'
import { ImagePlaceholder, OptionPills, PrimaryButton, SecondaryButton } from './primitives'
import { useStore } from './store-provider'

export function PriceLine({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className={cn('font-semibold text-foreground tabular-nums', large ? 'text-xl' : 'text-sm')}>{formatPrice(product.price)}</span>
      {product.showMrp && (
        <span className={cn('text-muted-foreground line-through tabular-nums', large ? 'text-sm' : 'text-xs')}>
          <span className="sr-only">MRP </span>
          {formatPrice(product.mrp)}
        </span>
      )}
    </div>
  )
}

export function useAddedFlash() {
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1400)
    return () => clearTimeout(t)
  }, [added])
  return [added, () => setAdded(true)] as const
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, buyNow, wishlist, toggleWishlist, setQuickViewId } = useStore()
  const [option, setOption] = useState(product.options[0])
  const [added, flash] = useAddedFlash()
  const saved = wishlist.includes(product.id)

  return (
    <article className="flex flex-col gap-3">
      <div className="relative">
        <button
          type="button"
          onClick={() => setQuickViewId(product.id)}
          className="group block w-full overflow-hidden rounded-lg transition-opacity hover:opacity-90"
          aria-label={`Quick view ${product.title}`}
        >
          {product.images?.[0] ? (
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-card">
              <Image
                src={product.images[0]}
                alt={product.imageAltTexts?.[0] ?? product.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none"
              />
            </div>
          ) : (
            <ImagePlaceholder className="transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none" />
          )}
        </button>
        {product.badge && (
          <span className="absolute left-2 top-2 rounded bg-background px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-background text-foreground transition-opacity hover:opacity-80"
        >
          <Heart className={cn('size-4', saved && 'fill-current')} />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setQuickViewId(product.id)}
          className="text-left text-sm font-medium leading-snug text-foreground transition-opacity hover:opacity-70"
        >
          {product.title}
        </button>
        <PriceLine product={product} />
      </div>

      <OptionPills label={`Select ${product.optionLabel.toLowerCase()}`} options={product.options} value={option} onChange={setOption} />

      <div className="mt-auto grid grid-cols-2 gap-2">
        <SecondaryButton
          type="button"
          className="px-2 py-2 text-xs sm:text-sm"
          onClick={() => {
            addToCart(product.id, option)
            flash()
          }}
          aria-live="polite"
        >
          {added ? (
            <>
              <Check className="size-4" aria-hidden="true" /> Added!
            </>
          ) : (
            'Add to Cart'
          )}
        </SecondaryButton>
        <PrimaryButton type="button" className="px-2 py-2 text-xs sm:text-sm" onClick={() => buyNow(product.id, option)}>
          Buy Now
        </PrimaryButton>
      </div>
    </article>
  )
}
