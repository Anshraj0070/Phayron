import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/admin'
import { AdminAuthForm } from '@/components/admin/admin-auth-form'

export const metadata = { title: 'Admin Setup', robots: { index: false } }

export default async function AdminSetupPage() {
  if (await getAdminSession()) redirect('/admin')
  return <AdminAuthForm mode="sign-up" />
}
