import Link from 'next/link'
import { desc } from 'drizzle-orm'
import { Download } from 'lucide-react'
import { db } from '@/lib/db'
import { orders, returnRequests } from '@/lib/db/schema'
import { ORDER_STATUSES, RETURN_STATUSES, requireAdmin } from '@/lib/admin'
import { STORE, formatPrice } from '@/lib/store-config'
import { cn } from '@/lib/utils'
import { StatusSelect } from '@/components/admin/status-select'
import { SignOutButton } from '@/components/admin/sign-out-button'

export const metadata = { title: 'Orders Dashboard', robots: { index: false } }

function formatDate(d: Date) {
  return d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
}

function formatDayHeading(d: Date) {
  return d.toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function groupByDate<T extends { createdAt: Date }>(rows: T[]) {
  const groups: { date: string; items: T[] }[] = []
  for (const row of rows) {
    const date = formatDayHeading(row.createdAt)
    const last = groups[groups.length - 1]
    if (last && last.date === date) {
      last.items.push(row)
    } else {
      groups.push({ date, items: [row] })
    }
  }
  return groups
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const session = await requireAdmin()
  const tab = (await searchParams).tab === 'returns' ? 'returns' : 'orders'

  const [orderRows, returnRows] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(500),
    db.select().from(returnRequests).orderBy(desc(returnRequests.createdAt)).limit(500),
  ])
  const newOrders = orderRows.filter((o) => o.status === 'New').length
  const newReturns = returnRows.filter((r) => r.status === 'New').length

  return (
    <div className="min-h-dvh bg-secondary">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <div className="flex flex-col">
            <span className="text-base font-semibold text-foreground">{STORE.name} Admin</span>
            <span className="text-xs text-muted-foreground">{session.user.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
              View store
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Dashboard sections" className="flex gap-2">
            <TabLink href="/admin" active={tab === 'orders'} label="Orders" count={newOrders} />
            <TabLink href="/admin?tab=returns" active={tab === 'returns'} label="Returns" count={newReturns} />
          </nav>
          <a
            href={`/api/admin/export?type=${tab}`}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-85"
          >
            <Download className="size-4" aria-hidden="true" />
            Download Excel (CSV)
          </a>
        </div>

        {tab === 'orders' ? (
          orderRows.length === 0 ? (
            <EmptyState text="No orders yet. New orders appear here the moment a customer places them." />
          ) : (
            <div className="flex flex-col gap-6">
              {groupByDate(orderRows).map(({ date, items }) => (
                <section key={date} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-sm font-semibold text-foreground">{date}</h2>
                    <span className="text-xs text-muted-foreground">
                      {items.length} {items.length === 1 ? 'order' : 'orders'}
                    </span>
                  </div>
                  <TableShell>
                    <thead>
                      <tr>
                        {['Order', 'Customer', 'Address', 'Items', 'Total', 'Status'].map((h) => (
                          <Th key={h}>{h}</Th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((o) => (
                        <tr key={o.id} className="border-t border-border align-top">
                          <Td>
                            <div className="font-medium text-foreground">#{o.id}</div>
                            <div className="text-xs text-muted-foreground">{formatDate(o.createdAt)}</div>
                          </Td>
                          <Td>
                            <div className="font-medium text-foreground">{o.customerName}</div>
                            <a href={`tel:${o.mobile}`} className="text-xs text-muted-foreground underline underline-offset-2">
                              {o.mobile}
                            </a>
                            {o.email && <div className="text-xs text-muted-foreground">{o.email}</div>}
                          </Td>
                          <Td className="min-w-48">
                            {o.street}, {o.city}, {o.state} - {o.pincode}
                          </Td>
                          <Td className="min-w-56">
                            <ul className="flex flex-col gap-1">
                              {o.items.map((i, idx) => (
                                <li key={idx}>
                                  {i.title} <span className="text-muted-foreground">· {i.option} × {i.qty}</span>
                                </li>
                              ))}
                            </ul>
                            {o.coupon && <div className="mt-1 text-xs text-muted-foreground">Coupon: {o.coupon}</div>}
                          </Td>
                          <Td className="whitespace-nowrap font-medium text-foreground">
                            {formatPrice(o.total)}
                            <div className="text-xs font-normal text-muted-foreground">COD</div>
                          </Td>
                          <Td>
                            <StatusSelect kind="order" id={o.id} value={o.status} options={ORDER_STATUSES} />
                          </Td>
                        </tr>
                      ))}
                    </tbody>
                  </TableShell>
                </section>
              ))}
            </div>
          )
        ) : returnRows.length === 0 ? (
          <EmptyState text="No return or exchange requests yet." />
        ) : (
          <div className="flex flex-col gap-6">
            {groupByDate(returnRows).map(({ date, items }) => (
              <section key={date} className="flex flex-col gap-2">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-sm font-semibold text-foreground">{date}</h2>
                  <span className="text-xs text-muted-foreground">
                    {items.length} {items.length === 1 ? 'request' : 'requests'}
                  </span>
                </div>
                <TableShell>
                  <thead>
                    <tr>
                      {['Request', 'Order / Mobile', 'Item', 'Type', 'Reason', 'UPI / Refund', 'Status'].map((h) => (
                        <Th key={h}>{h}</Th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((r) => (
                      <tr key={r.id} className="border-t border-border align-top">
                        <Td>
                          <div className="font-medium text-foreground">{r.id}</div>
                          <div className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</div>
                        </Td>
                        <Td>
                          <div className="font-medium text-foreground">#{r.orderId}</div>
                          <a href={`tel:${r.mobile}`} className="text-xs text-muted-foreground underline underline-offset-2">
                            {r.mobile}
                          </a>
                        </Td>
                        <Td className="min-w-40">{r.item}</Td>
                        <Td>
                          {r.requestType}
                          {r.newSize && <div className="text-xs text-muted-foreground">New size: {r.newSize}</div>}
                        </Td>
                        <Td className="min-w-40">{r.reason}</Td>
                        <Td className="min-w-40 break-all">{r.refundDetails ?? '—'}</Td>
                        <Td>
                          <StatusSelect kind="return" id={r.id} value={r.status} options={RETURN_STATUSES} />
                        </Td>
                      </tr>
                    ))}
                  </tbody>
                </TableShell>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function TabLink({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium',
        active ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background text-foreground',
      )}
    >
      {label}
      {count > 0 && (
        <span
          className={cn(
            'rounded-full px-2 py-0.5 text-xs',
            active ? 'bg-primary-foreground text-primary' : 'bg-primary text-primary-foreground',
          )}
        >
          {count} new
        </span>
      )}
    </Link>
  )
}

function TableShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-background">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  )
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th scope="col" className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {children}
    </th>
  )
}

function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn('px-4 py-3 leading-relaxed text-foreground', className)}>{children}</td>
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-background px-6 py-16 text-center text-sm text-muted-foreground">
      {text}
    </div>
  )
}
