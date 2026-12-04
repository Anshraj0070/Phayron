import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth, isAdminEmail } from '@/lib/auth'

export const ORDER_STATUSES = ['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'] as const
export const RETURN_STATUSES = ['New', 'Approved', 'Picked Up', 'Refunded / Exchanged', 'Rejected'] as const

export async function getAdminSession() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user || !isAdminEmail(session.user.email)) return null
  return session
}

export async function requireAdmin() {
  const session = await getAdminSession()
  if (!session) redirect('/admin/sign-in')
  return session
}
