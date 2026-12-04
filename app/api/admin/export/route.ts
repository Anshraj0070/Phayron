import { desc } from 'drizzle-orm'
import { db } from '@/lib/db'
import { orders, returnRequests } from '@/lib/db/schema'
import { getAdminSession } from '@/lib/admin'

function csvCell(value: unknown) {
  const text = value === null || value === undefined ? '' : String(value)
  // Prefix formula-like values so spreadsheets never execute them.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return `"${safe.replace(/"/g, '""')}"`
}

function toCsv(header: string[], rows: unknown[][]) {
  return '\uFEFF' + [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
}

function formatDate(d: Date) {
  return d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
}

export async function GET(request: Request) {
  if (!(await getAdminSession())) {
    return new Response('Unauthorized', { status: 401 })
  }

  const type = new URL(request.url).searchParams.get('type') === 'returns' ? 'returns' : 'orders'
  let csv: string

  if (type === 'orders') {
    const rows = await db.select().from(orders).orderBy(desc(orders.createdAt))
    csv = toCsv(
      ['Order ID', 'Date', 'Status', 'Customer', 'Mobile', 'Email', 'Address', 'City', 'State', 'Pincode', 'Items', 'Coupon', 'Subtotal', 'Discount', 'Shipping', 'Total', 'Payment'],
      rows.map((o) => [
        o.id,
        formatDate(o.createdAt),
        o.status,
        o.customerName,
        o.mobile,
        o.email,
        o.street,
        o.city,
        o.state,
        o.pincode,
        o.items.map((i) => `${i.title} (${i.optionLabel}: ${i.option}) x${i.qty}`).join('; '),
        o.coupon,
        o.subtotal,
        o.discount,
        o.shipping,
        o.total,
        o.payment,
      ]),
    )
  } else {
    const rows = await db.select().from(returnRequests).orderBy(desc(returnRequests.createdAt))
    csv = toCsv(
      ['Request ID', 'Date', 'Status', 'Order ID', 'Mobile', 'Item', 'Type', 'New Size', 'Reason', 'UPI / Refund Details', 'Photo'],
      rows.map((r) => [
        r.id,
        formatDate(r.createdAt),
        r.status,
        r.orderId,
        r.mobile,
        r.item,
        r.requestType,
        r.newSize,
        r.reason,
        r.refundDetails,
        r.photoName,
      ]),
    )
  }

  const date = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${type}-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
