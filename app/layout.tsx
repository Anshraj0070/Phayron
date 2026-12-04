import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { SITE_URL } from '@/lib/site-url'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const TITLE = 'PHAYRON — Gym Apparel & Fitness Accessories'
const DESCRIPTION =
  'PHAYRON is a modern gymwear and activewear brand offering gym T-shirts, oversized tees, compression wear, and fitness accessories across India with Cash on Delivery.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | PHAYRON',
  },
  description: DESCRIPTION,
  keywords: [
    'PHAYRON',
    'gym wear',
    'activewear',
    'compression t-shirt',
    'oversized gym t-shirt',
    'men gym clothing',
    'women activewear',
    'fitness accessories',
    'India gym apparel',
  ],
  authors: [{ name: 'PHAYRON' }],
  creator: 'PHAYRON',
  publisher: 'PHAYRON',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'PHAYRON',
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: '/hero-banner.webp',
        width: 1200,
        height: 630,
        alt: 'PHAYRON — Gymwear & Activewear',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/hero-banner.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
