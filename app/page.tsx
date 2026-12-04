import { CartDrawer } from '@/components/store/cart-drawer'
import { CheckoutModal } from '@/components/store/checkout-modal'
import { Hero } from '@/components/store/hero'
import { ProductCatalog } from '@/components/store/product-catalog'
import { QuickViewModal } from '@/components/store/quick-view-modal'
import { AnnouncementBar, SiteHeader } from '@/components/store/site-header'
import { PolicyModal, SiteFooter, TrustStrip } from '@/components/store/site-footer'
import { StoreProvider } from '@/components/store/store-provider'
import { TrackReturnModal } from '@/components/store/track-return-modal'
import { SITE_URL } from '@/lib/site-url'
import { PRODUCTS, STORE } from '@/lib/store-config'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Store',
      name: STORE.name,
      url: SITE_URL,
      email: STORE.email,
      image: `${SITE_URL}/hero-banner.webp`,
      description:
        'PHAYRON is a modern gymwear and activewear brand offering gym T-shirts, oversized tees, compression wear, and fitness accessories across India.',
    },
    {
      '@type': 'ItemList',
      itemListElement: PRODUCTS.filter((p) => p.price !== null).map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: p.title,
          image: p.images?.[0] ? `${SITE_URL}${p.images[0]}` : undefined,
          brand: { '@type': 'Brand', name: STORE.name },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: p.price,
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    },
  ],
}

export default function Page() {
  return (
    <StoreProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <ProductCatalog />
        <TrustStrip />
      </main>
      <SiteFooter />
      <CartDrawer />
      <QuickViewModal />
      <CheckoutModal />
      <TrackReturnModal />
      <PolicyModal />
    </StoreProvider>
  )
}
