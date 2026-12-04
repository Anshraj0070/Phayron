'use client'

import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export function SignOutButton() {
  const router = useRouter()
  return (
    <button
      type="button"
      onClick={async () => {
        await authClient.signOut()
        router.push('/admin/sign-in')
        router.refresh()
      }}
      className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
    >
      Sign out
    </button>
  )
}
