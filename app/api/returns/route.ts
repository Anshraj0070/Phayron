import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { returnRequests } from '@/lib/db/schema'
import { cleanText, makeId, sendToSheet } from '@/lib/sheet-webhook'
import { RETURN_REASONS, SIZES_FOR_EXCHANGE } from '@/lib/store-config'

function bad(message: string) {
  return NextResponse.json({ error: message }, { status: 400 })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return bad('Invalid request.')
  }

  const type = body.type === 'refund' ? 'refund' : body.type === 'exchange' ? 'exchange' : null
  const orderId = cleanText(body.orderId, 30).replace(/^#/, '').toUpperCase()
  const mobile = cleanText(body.mobile, 10)
  const item = cleanText(body.item, 200)
  const reason = cleanText(body.reason, 100)
  const newSize = cleanText(body.newSize, 10)
  const refundDetails = cleanText(body.refundDetails, 200)
  const photoName = cleanText(body.photoName, 150)

  if (!type) return bad('Please choose a request type.')
  if (!orderId) return bad('Please enter your Order ID.')
  if (!/^\d{10}$/.test(mobile)) return bad('Please enter your 10-digit mobile number.')
  if (!item) return bad('Please enter the item name.')
  if (!RETURN_REASONS.includes(reason)) return bad('Please select a reason.')
  if (type === 'exchange' && !SIZES_FOR_EXCHANGE.includes(newSize)) return bad('Please select the new size.')
  if (type === 'refund' && !refundDetails) return bad('Please enter your UPI ID or bank details for the refund.')

  const ticket = makeId('RET')
  const requestType = type === 'exchange' ? 'Size Exchange' : 'Return & Refund'
  try {
    await db.insert(returnRequests).values({
      id: ticket,
      orderId,
      mobile,
      item,
      requestType,
      newSize: type === 'exchange' ? newSize : null,
      reason,
      refundDetails: refundDetails || null,
      photoName: photoName || null,
    })
  } catch (error) {
    console.error('Return save failed:', error)
    return NextResponse.json({ error: 'We could not submit your request. Please try again or contact us on WhatsApp.' }, { status: 502 })
  }

  try {
    await sendToSheet({
      type: 'return',
      ticket,
      submittedAt: new Date().toISOString(),
      orderId,
      mobile,
      item,
      requestType,
      newSize: type === 'exchange' ? newSize : '',
      reason,
      refundDetails,
      photoName,
    })
  } catch (error) {
    console.error('Google Sheet copy failed (request is saved in the database):', error)
  }
  return NextResponse.json({ ticket, saved: true })
}
