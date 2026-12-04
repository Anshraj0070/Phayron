import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/admin'
import { AdminAuthForm } from '@/components/admin/admin-auth-form'

export const metadata = { title: 'Admin Sign In', robots: { index: false } }

export default async function AdminSignInPage() {
  if (await getAdminSession()) redirect('/admin')
  return <AdminAuthForm mode="sign-in" />
}
