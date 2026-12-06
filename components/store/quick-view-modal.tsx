'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { formatPrice, whatsappLink, type Product } from '@/lib/store-config'
import { Modal } from './overlay'
import { ImagePlaceholder, OptionPills, PrimaryButton, QtyStepper, SecondaryButton, WhatsAppIcon } from './primitives'
import { PriceLine, useAddedFlash } from './product-card'
import { getProduct, useStore } from './store-provider'

function QuickViewBody({ product }: { product: Product }) {
  const { addToCart, buyNow } = useStore()
  const [option, setOption] = useState(product.options[0])
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [added, flash] = useAddedFlash()

  const askMessage = `Hi! I have a question about ${product.title} (${product.optionLabel}: ${option}, Qty: ${qty}, Price: ${formatPrice(product.price)}).`

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        {product.images?.length ? (
          <div className="relative aspect-[3/4] w-full max-h-[56dvh] overflow-hidden rounded-lg bg-card">
            <Image
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.imageAltTexts?.[activeImage] ?? `${product.title} image ${activeImage + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        ) : (
          <ImagePlaceholder label={activeImage === 0 ? 'MAIN PRODUCT IMAGE' : `ANGLE ${activeImage} IMAGE`} />
        )}
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {product.images?.length
            ? product.images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={
                    index === 0
                      ? `${product.title}, main image`
                      : product.imageAltTexts?.[index] ?? `${product.title}, image ${index + 1}`
                  }
                  aria-pressed={activeImage === index}
                  className={`relative aspect-[3/4] overflow-hidden rounded-lg bg-card ring-offset-2 transition-opacity hover:opacity-80 ${activeImage === index ? 'ring-2 ring-primary' : ''}`}
                >
                  <Image src={src} alt="" fill sizes="96px" className="object-contain" />
                </button>
              ))
            : [0, 1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={i === 0 ? 'Main image' : `Angle ${i} image`}
                  aria-pressed={activeImage === i}
                  className={`rounded-lg ring-offset-2 transition-opacity hover:opacity-80 ${activeImage === i ? 'ring-2 ring-primary' : ''}`}
                >
                  <ImagePlaceholder label={i === 0 ? 'MAIN' : `ANGLE ${i}`} />
                </button>
              ))}
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold leading-snug text-foreground">{product.title}</h3>
          <PriceLine product={product} large />
          <p className="text-xs text-muted-foreground">Inclusive of all taxes</p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-foreground">
            {product.optionLabel}: <span className="text-muted-foreground">{option}</span>
          </p>
          <OptionPills label={`Select ${product.optionLabel.toLowerCase()}`} options={product.options} value={option} onChange={setOption} size="md" />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-foreground">Quantity</p>
          <QtyStepper value={qty} onChange={setQty} />
        </div>

        <div className="rounded-lg bg-card p-4">
          <p className="mb-2 text-sm font-medium text-foreground">Specifications</p>
          <ul className="list-disc flex flex-col gap-1 pl-5 text-sm leading-relaxed text-muted-foreground">
            {product.specifications ? (
              <>
                {product.specifications.fabric && <li>Fabric: {product.specifications.fabric}</li>}
                {product.specifications.material && <li>Material: {product.specifications.material}</li>}
                {product.specifications.color && <li>Color: {product.specifications.color}</li>}
                {product.specifications.length && <li>Product Length: {product.specifications.length}</li>}
                {product.specifications.width && <li>Product Width: {product.specifications.width}</li>}
                {product.specifications.capacity && <li>Capacity: {product.specifications.capacity}</li>}
                {product.specifications.type && <li>Type: {product.specifications.type}</li>}
                {product.specifications.genericName && <li>Generic Name: {product.specifications.genericName}</li>}
                {product.specifications.patternType && <li>Pattern: {product.specifications.patternType}</li>}
                {product.specifications.neck && <li>Neck: {product.specifications.neck}</li>}
                {product.specifications.sleeveLength && <li>Sleeve length: {product.specifications.sleeveLength}</li>}
                {product.specifications.waistRise && <li>Waist rise: {product.specifications.waistRise}</li>}
                {product.specifications.waistClosure && <li>Waist closure: {product.specifications.waistClosure}</li>}
                {product.specifications.wear && <li>Wear: {product.specifications.wear}</li>}
              </>
            ) : (
              <>
                <li>[Fabric / Material]</li>
                <li>[Weight / Dimensions]</li>
                <li>[Fit / Size guide]</li>
                <li>[Care instructions]</li>
              </>
            )}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <SecondaryButton
              type="button"
              onClick={() => {
                addToCart(product.id, option, qty)
                flash()
              }}
            >
              {added ? (
                <>
                  <Check className="size-4" aria-hidden="true" /> Added!
                </>
              ) : (
                'Add to Cart'
              )}
            </SecondaryButton>
            <PrimaryButton type="button" onClick={() => buyNow(product.id, option, qty)}>
              Buy Now
            </PrimaryButton>
          </div>
          <a
            href={whatsappLink(askMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
          >
            <WhatsAppIcon className="size-4" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

export function QuickViewModal() {
  const { quickViewId, setQuickViewId } = useStore()
  const product = quickViewId ? getProduct(quickViewId) : undefined

  return (
    <Modal open={!!product} onClose={() => setQuickViewId(null)} title="Product Details" className="sm:max-w-4xl">
      {product && <QuickViewBody key={product.id} product={product} />}
    </Modal>
  )
}
