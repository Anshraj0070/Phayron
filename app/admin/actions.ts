'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { orders, returnRequests } from '@/lib/db/schema'
import { ORDER_STATUSES, RETURN_STATUSES, getAdminSession } from '@/lib/admin'

export async function updateOrderStatus(id: string, status: string) {
  if (!(await getAdminSession())) throw new Error('Unauthorized')
  if (!(ORDER_STATUSES as readonly string[]).includes(status)) throw new Error('Invalid status')
  await db.update(orders).set({ status }).where(eq(orders.id, id))
  revalidatePath('/admin')
}

export async function updateReturnStatus(id: string, status: string) {
  if (!(await getAdminSession())) throw new Error('Unauthorized')
  if (!(RETURN_STATUSES as readonly string[]).includes(status)) throw new Error('Invalid status')
  await db.update(returnRequests).set({ status }).where(eq(returnRequests.id, id))
  revalidatePath('/admin')
}
