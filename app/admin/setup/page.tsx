import { redirect } from 'next/navigation'

export const metadata = { title: 'Admin Setup', robots: { index: false } }

export default function AdminSetupPage() {
  redirect('/admin/sign-in')
}
