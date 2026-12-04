'use client'

import { useState } from 'react'
import { Check, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react'
import { ORDER_STEPS, STORE, whatsappLink } from '@/lib/store-config'
import { cn } from '@/lib/utils'
import { Modal } from './overlay'
import { Field, inputClass, PrimaryButton, WhatsAppIcon } from './primitives'
import { useStore, type TrackTab } from './store-provider'

function normalizeOrderId(id: string) {
  return id.trim().replace(/^#/, '').toUpperCase()
}

function StatusBar({ current }: { current: number }) {
  return (
    <ol className="flex flex-col gap-4 sm:flex-row sm:gap-0">
      {ORDER_STEPS.map((step, i) => {
        const done = i <= current
        return (
          <li key={step} className="relative flex items-center gap-3 sm:flex-1 sm:flex-col sm:gap-2 sm:text-center">
            {i > 0 && (
              <span
                className={cn('absolute hidden h-0.5 sm:left-[-50%] sm:right-1/2 sm:top-3 sm:block', i <= current ? 'bg-primary' : 'bg-border')}
                aria-hidden="true"
              />
            )}
            <span
              className={cn(
                'relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-semibold',
                done ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background text-muted-foreground',
              )}
            >
              {done ? <Check className="size-3" aria-hidden="true" /> : i + 1}
            </span>
            <span className={cn('text-xs', done ? 'font-medium text-foreground' : 'text-muted-foreground')}>
              {step}
              {i === current && <span className="sr-only"> (current status)</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function TrackOrder() {
  const { orders } = useStore()
  const [orderId, setOrderId] = useState('')
  const [mobile, setMobile] = useState('')
  const [result, setResult] = useState<{ id: string; step: number; known: boolean } | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const id = normalizeOrderId(orderId)
          const match = orders.find((o) => o.id === id && o.customer.mobile === mobile.trim())
          setResult({ id, step: match ? 0 : 2, known: !!match })
        }}
        className="flex flex-col gap-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Order ID" htmlFor="tr-id">
            <input id="tr-id" required value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="#GYM-1024" className={inputClass} />
          </Field>
          <Field label="Registered Mobile Number" htmlFor="tr-mobile">
            <input
              id="tr-mobile"
              required
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              title="Enter your 10-digit mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <PrimaryButton type="submit" className="sm:self-start">
          Track Order
        </PrimaryButton>
      </form>

      {result && (
        <div className="flex flex-col gap-5 rounded-lg bg-card p-5" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold text-foreground">Order #{result.id}</p>
            <p className="text-xs text-muted-foreground">Current status: {ORDER_STEPS[result.step]}</p>
          </div>
          <StatusBar current={result.step} />
          <div className="flex flex-col gap-1 border-t pt-4 text-sm">
            <p className="text-muted-foreground">Courier tracking link</p>
            <p className="font-medium text-foreground">{STORE.trackingLink}</p>
            {!result.known && (
              <p className="mt-2 text-xs text-muted-foreground">
                Sample status shown — update order statuses from your order sheet or connect a database.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function ReturnRequest() {
  const [submitted, setSubmitted] = useState(false)

  const submitReturn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = [
      '*Return request*',
      `Customer name: ${String(data.get('customerName')).trim()}`,
      `Mobile number: ${String(data.get('mobile')).trim()}`,
      `Order ID: #${normalizeOrderId(String(data.get('orderId')))}`,
      `Item: ${String(data.get('item')).trim()}`,
      `Defect / issue: ${String(data.get('defect')).trim()}`,
    ].join('\n')
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-8 text-center" aria-live="polite">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <PackageCheck aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-lg font-semibold text-foreground">Your message is ready</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            WhatsApp should open with your return details filled in. Send the message and attach a clear photo of the issue to help us review it.
          </p>
        </div>
        <button type="button" onClick={() => setSubmitted(false)} className="text-sm text-muted-foreground underline underline-offset-2">
          Start another return
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <section className="relative overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground sm:p-6">
        <div className="relative z-10 flex max-w-lg flex-col gap-3">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium">
            <Sparkles aria-hidden="true" /> We&apos;ll make it right
          </span>
          <h2 className="text-2xl font-bold tracking-tight">Something not quite right?</h2>
          <p className="text-sm leading-relaxed text-primary-foreground/85">
            Tell us what happened. We&apos;ll prepare your message so our team can help with your return.
          </p>
        </div>
        <PackageCheck className="absolute -bottom-5 -right-2 size-32 rotate-[-12deg] text-primary-foreground/10" aria-hidden="true" />
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { Icon: ShieldCheck, title: 'Share the details', detail: 'Tell us about your order and item.' },
          { Icon: WhatsAppIcon, title: 'Chat with our team', detail: 'Review the message before sending.' },
          { Icon: PackageCheck, title: 'We’ll help you', detail: 'Attach a photo so we can review it.' },
        ].map(({ Icon, title, detail }, index) => (
          <div key={title} className="flex items-start gap-3 rounded-xl border bg-background p-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-xs font-semibold text-foreground">0{index + 1} · {title}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={submitReturn} className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="rt-name">
          <input id="rt-name" name="customerName" required autoComplete="name" placeholder="Name on your order" className={inputClass} />
        </Field>
        <Field label="Mobile / WhatsApp number" htmlFor="rt-mobile">
          <input
            id="rt-mobile"
            name="mobile"
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[0-9]{10}"
            maxLength={10}
            title="Enter your 10-digit mobile number"
            placeholder="10-digit number"
            className={inputClass}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Order ID" htmlFor="rt-id" hint="Helps us find your purchase.">
          <input id="rt-id" name="orderId" required placeholder="#GYM-1024" className={inputClass} />
        </Field>
        <Field label="Item name" htmlFor="rt-item">
          <input id="rt-item" name="item" required placeholder="Product and size" className={inputClass} />
        </Field>
      </div>
      <Field label="What&apos;s wrong with the item?" htmlFor="rt-defect" hint="Add a few details so we can help faster.">
        <textarea
          id="rt-defect"
          name="defect"
          required
          minLength={8}
          maxLength={600}
          rows={4}
          placeholder="Describe the defect or issue you noticed…"
          className={`${inputClass} min-h-28 resize-y`}
        />
      </Field>
      <div className="flex items-start gap-3 rounded-xl border border-dashed bg-background p-3 text-sm">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <ShieldCheck aria-hidden="true" />
        </span>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Your details will be added to a WhatsApp message for you to review. You can attach product photos in the chat before sending.
        </p>
      </div>
      <PrimaryButton type="submit" className="mt-1 w-full py-3">
        <WhatsAppIcon className="size-4" /> Prepare return on WhatsApp
      </PrimaryButton>
      </form>
    </div>
  )
}

export function TrackReturnModal() {
  const { trackTab, setTrackTab } = useStore()

  return (
    <Modal open={trackTab !== null} onClose={() => setTrackTab(null)} title="Start a return" className="sm:max-w-2xl">
      <ReturnRequest />
    </Modal>
  )
}
