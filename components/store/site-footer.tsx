'use client'

import { Banknote, Mail, RefreshCcw, Truck } from 'lucide-react'
import { CATEGORY_FILTERS, STORE, whatsappLink } from '@/lib/store-config'
import { Modal } from './overlay'
import { WhatsAppIcon } from './primitives'
import { useStore, type PolicyKey } from './store-provider'

const TRUST_ITEMS: { Icon: typeof Banknote; title: string; detail?: string }[] = [
  { Icon: Banknote, title: 'Cash on Delivery Available' },
  { Icon: RefreshCcw, title: '7-Day Easy Return & Exchange' },
  { Icon: Truck, title: 'Delivery in 7–10 days', detail: 'Delivered across India' },
]

const POLICIES: Record<PolicyKey, { title: string; sections: { heading: string; body: string }[] }> = {
  about: {
    title: 'About Us – PHAYRON',
    sections: [
      {
        heading: 'Welcome to PHAYRON!',
        body: 'PHAYRON is a modern gymwear and activewear brand focused on bringing stylish, comfortable and affordable clothing to fitness enthusiasts.\n\nOur goal is to make everyday fitness wear accessible to everyone. We believe that confidence, comfort and personal style go hand in hand.',
      },
      {
        heading: 'What We Offer',
        body: "• Gym T-shirts\n• Men's Activewear\n• Comfortable Everyday Clothing\n• Fitness-inspired Fashion",
      },
      {
        heading: 'Our Mission',
        body: 'Our mission is to make fitness fashion accessible through stylish designs, comfortable clothing and a convenient online shopping experience.',
      },
      {
        heading: 'Our Shopping Experience',
        body: 'Customers can explore our product collection through the PHAYRON website. Orders and fulfilment are handled through our designated shopping platform, as disclosed at the time of purchase.\n\nThank you for choosing PHAYRON.\nPHAYRON – Wear Your Confidence.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy – PHAYRON',
    sections: [
      {
        heading: 'Last Updated: 4 December 2026',
        body: 'At PHAYRON, we respect your privacy and take reasonable steps to protect your personal information.',
      },
      {
        heading: '1. Information We Collect',
        body: 'When you submit an order request or contact us, we may collect:\n\n• Full Name\n• Mobile Number\n• Email Address (if provided)\n• Shipping Address\n• Billing Address (if different)\n• City, State and PIN Code',
      },
      {
        heading: '2. How We Use Your Information',
        body: 'We use your information to:\n\n• Process your order request\n• Arrange product delivery\n• Contact you regarding your order\n• Provide customer support\n• Handle returns and complaints',
      },
      {
        heading: '3. Sharing of Information',
        body: 'We may share necessary customer details with suppliers and delivery partners to process orders and arrange deliveries.',
      },
      {
        heading: '4. Data Protection',
        body: 'We take reasonable steps to protect your personal information against unauthorised access or misuse.',
      },
      {
        heading: '5. Your Privacy Rights',
        body: 'You can contact us to request correction or deletion of your personal information, subject to applicable legal requirements.',
      },
      {
        heading: '6. Contact Us',
        body: 'For privacy-related questions, contact us:\n\nBrand Name: PHAYRON\nEmail: PHAYRONCLOTHING@GMAIL.COM\nPhone / WhatsApp: +91 7339860678\nAddress: 31/41, Kishangarh Rd, Deshwali Mohalla, Kishangarh, Rajasthan – 305802, India\n\nPHAYRON – Wear Your Confidence.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      { heading: 'Orders', body: 'Explain order confirmation, pricing and availability terms.' },
      { heading: 'Payments', body: 'We accept Cash on Delivery only. Pay in cash when your order arrives.' },
      { heading: 'Liability', body: 'Add any limitation of liability or usage terms.' },
    ],
  },
  returns: {
    title: 'Return & Refund Policy – PHAYRON',
    sections: [
      {
        heading: 'Overview',
        body: 'At PHAYRON, customer satisfaction is important to us. We aim to provide a smooth and transparent return experience.',
      },
      {
        heading: '1. Return Notification',
        body: 'Customers are requested to inform PHAYRON through WhatsApp within 5 days of receiving their product if they wish to request a return. This helps us assist with the return process on time.',
      },
      {
        heading: '2. Return Eligibility',
        body: "Returns and replacements will be handled according to the applicable supplier platform's return policy and eligibility conditions.",
      },
      {
        heading: '3. Damaged, Defective or Wrong Products',
        body: 'If a customer receives a damaged, defective or incorrect product, they should contact us as soon as possible through WhatsApp.',
      },
      {
        heading: '4. Unboxing Video',
        body: 'Customers are requested to record a continuous video while opening their parcel. The video should clearly show the package and product. This may help us investigate product-related complaints.\n\nAn unboxing video is recommended as supporting evidence but its absence alone will not automatically invalidate a genuine complaint.',
      },
      {
        heading: '5. Return Process',
        body: 'Customers can contact us on WhatsApp at +91 7339860678 with their order details. We will guide them through the applicable return process.',
      },
      {
        heading: '6. Refund Process',
        body: "Approved refunds will be processed according to the supplier platform's refund procedure and applicable rules.",
      },
      {
        heading: '7. Contact Us',
        body: 'Brand Name: PHAYRON\nEmail: PHAYRONCLOTHING@GMAIL.COM\nPhone / WhatsApp: +91 7339860678\nAddress: 31/41, Kishangarh Rd, Deshwali Mohalla, Kishangarh, Rajasthan – 305802, India\n\nPHAYRON – Wear Your Confidence.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation Policy – PHAYRON',
    sections: [
      {
        heading: 'Overview',
        body: 'At PHAYRON, we aim to provide a smooth and transparent ordering experience.',
      },
      {
        heading: '1. Before Order Placement',
        body: 'Customers can cancel their order request at any time before PHAYRON places the order through the supplier platform.',
      },
      {
        heading: '2. After Order Placement',
        body: "Once an order has been placed through the supplier platform, cancellation will be subject to the applicable supplier platform's cancellation policy.",
      },
      {
        heading: '3. How to Request Cancellation',
        body: 'Customers can contact us through WhatsApp at +91 7339860678 and share their order details to request cancellation assistance.',
      },
      {
        heading: '4. Refund for Cancelled Orders',
        body: "If a cancellation is approved and payment has been made, the refund will be handled according to the supplier platform's refund procedure.",
      },
      {
        heading: '5. Contact Us',
        body: 'Brand Name: PHAYRON\nEmail: PHAYRONCLOTHING@GMAIL.COM\nPhone / WhatsApp: +91 7339860678\nAddress: 31/41, Kishangarh Rd, Deshwali Mohalla, Kishangarh, Rajasthan – 305802, India\n\nPHAYRON – Wear Your Confidence.',
      },
    ],
  },
  seller: {
    title: 'Seller Information – PHAYRON',
    sections: [
      {
        heading: 'Business Details',
        body: '• Brand Name: PHAYRON\n• Business Type: Online Clothing Reselling\n• Business Model: Third-Party Supplier Fulfilment\n• Business Address: 31/41, Kishangarh Rd, Deshwali Mohalla, Kishangarh, Rajasthan – 305802, India\n• Customer Support Email: PHAYRONCLOTHING@GMAIL.COM\n• Phone / WhatsApp: +91 7339860678',
      },
      {
        heading: 'Product Information',
        body: 'PHAYRON displays clothing products on its website. Customers can contact us through WhatsApp for product enquiries and order assistance.',
      },
      {
        heading: 'Order Fulfilment',
        body: 'Orders are placed through a third-party supplier platform, which handles product fulfilment and delivery according to its applicable terms and policies.',
      },
      {
        heading: 'GST Information',
        body: 'GST registration details will be provided where applicable under Indian law.',
      },
      {
        heading: 'Customer Support',
        body: 'For product enquiries, order assistance, returns or complaints, customers can contact our team using the details above.\n\nPHAYRON – Wear Your Confidence.',
      },
    ],
  },
  grievance: {
    title: 'Grievance Redressal Policy – PHAYRON',
    sections: [
      {
        heading: 'Overview',
        body: 'At PHAYRON, customer satisfaction is important to us. We aim to handle customer complaints fairly and promptly.',
      },
      {
        heading: '1. Types of Complaints',
        body: 'Customers can contact us regarding:\n\n• Product-related issues\n• Damaged or incorrect products\n• Delivery-related issues\n• Return and refund queries\n• Order-related complaints\n• Customer service issues',
      },
      {
        heading: '2. How to Submit a Complaint',
        body: 'Customers can submit their complaints through WhatsApp or email.\n\nPlease provide your name, order details and a brief description of the issue.',
      },
      {
        heading: '3. Grievance Handling Team',
        body: 'Our PHAYRON Team is responsible for receiving, reviewing and addressing customer complaints.',
      },
      {
        heading: '4. Complaint Resolution',
        body: '• We will acknowledge complaints within 48 hours of receiving them.\n• We will make reasonable efforts to resolve complaints within 30 days, subject to applicable laws.\n• Customers will be provided with an update regarding their complaint when necessary.',
      },
      {
        heading: '5. Grievance Contact Details',
        body: 'Brand Name: PHAYRON\nGrievance Handling Team: PHAYRON Team\nEmail: PHAYRONCLOTHING@GMAIL.COM\nPhone / WhatsApp: +91 7339860678\nAddress: 31/41, Kishangarh Rd, Deshwali Mohalla, Kishangarh, Rajasthan – 305802, India',
      },
      {
        heading: '6. Customer Support Hours',
        body: 'Monday to Saturday, 10:00 AM to 6:00 PM.\n\nPHAYRON – Wear Your Confidence.',
      },
    ],
  },
}

export function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="border-y bg-card">
      <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 md:px-6">
        {TRUST_ITEMS.map(({ Icon, title, detail }) => (
          <li key={title} className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
            <Icon className="size-6 shrink-0 text-foreground" strokeWidth={1.5} aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function SiteFooter() {
  const { setCategory, setWishlistOnly, setTrackTab, setPolicy } = useStore()
  const linkClass = 'text-sm text-muted-foreground transition-opacity hover:opacity-70 text-left'

  return (
    <footer className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="text-base font-bold tracking-tight text-foreground">{STORE.name}</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Everyday gym wear and fitness accessories at honest prices.
          </p>
        </div>

        <nav aria-label="Shop" className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground">Shop</p>
          {CATEGORY_FILTERS.map((c) => (
            <button
              key={c.value}
              type="button"
              className={linkClass}
              onClick={() => {
                setCategory(c.value)
                setWishlistOnly(false)
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {c.navLabel}
            </button>
          ))}
        </nav>

        <nav aria-label="Help" className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground">Help</p>
          <button type="button" className={linkClass} onClick={() => setPolicy('about')}>
            About Us
          </button>
          <button type="button" className={linkClass} onClick={() => setTrackTab('return')}>
            Return
          </button>
          <button type="button" className={linkClass} onClick={() => setPolicy('privacy')}>
            Privacy Policy
          </button>
          <button type="button" className={linkClass} onClick={() => setPolicy('terms')}>
            Terms &amp; Conditions
          </button>
          <button type="button" className={linkClass} onClick={() => setPolicy('returns')}>
            Return &amp; Refund Policy
          </button>
          <button type="button" className={linkClass} onClick={() => setPolicy('cancellation')}>
            Cancellation Policy
          </button>
          <button type="button" className={linkClass} onClick={() => setPolicy('seller')}>
            Seller Information
          </button>
          <button type="button" className={linkClass} onClick={() => setPolicy('grievance')}>
            Grievance Redressal Policy
          </button>
        </nav>

        <div className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-foreground">Contact</p>
          <a
            href={whatsappLink('Hi! I need help with my order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-opacity hover:opacity-70"
          >
            <WhatsAppIcon className="size-4" /> {STORE.whatsappDisplay}
          </a>
          <a
            href={`mailto:${STORE.email}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-opacity hover:opacity-70"
          >
            <Mail className="size-4" aria-hidden="true" /> {STORE.email}
          </a>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground md:px-6">
          © {new Date().getFullYear()} {STORE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export function PolicyModal() {
  const { policy, setPolicy } = useStore()
  const content = policy ? POLICIES[policy] : null

  return (
    <Modal open={!!content} onClose={() => setPolicy(null)} title={content?.title ?? ''}>
      {content && (
        <div className="flex flex-col gap-5">
          {content.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-foreground">{s.heading}</h3>
              <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      )}
    </Modal>
  )
}
