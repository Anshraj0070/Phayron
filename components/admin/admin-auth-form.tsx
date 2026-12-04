'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Field, PrimaryButton, inputClass } from '@/components/store/primitives'

export function AdminAuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const isSignUp = mode === 'sign-up'

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setPending(true)
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '')
    const password = String(form.get('password') ?? '')

    let result: Awaited<ReturnType<typeof authClient.signIn.email>>
    try {
      result = isSignUp
        ? await authClient.signUp.email({ email, password, name: 'Store Admin' })
        : await authClient.signIn.email({ email, password })
    } catch (err) {
      console.error('Admin auth request failed', err)
      setPending(false)
      setError('Could not reach the server. Refresh the page and try again.')
      return
    }

    setPending(false)
    if (result.error) {
      setError(
        isSignUp
          ? 'Could not create the account. Use the admin email you set and a password of at least 8 characters.'
          : 'Incorrect email or password.',
      )
      return
    }
    router.push('/admin')
    router.refresh()
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-secondary px-4 py-12">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-xl border border-border bg-background p-6 shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold text-foreground">{isSignUp ? 'Create admin account' : 'Admin sign in'}</h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {isSignUp
              ? 'One-time setup. Use the same email you saved as ADMIN_EMAIL.'
              : 'View and manage your store orders.'}
          </p>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <Field label="Email" htmlFor="admin-email">
            <input id="admin-email" name="email" type="email" required autoComplete="email" className={inputClass} />
          </Field>
          <Field label="Password" htmlFor="admin-password" hint={isSignUp ? 'At least 8 characters.' : undefined}>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className={inputClass}
            />
          </Field>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <PrimaryButton type="submit" disabled={pending}>
            {pending ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
          </PrimaryButton>
        </form>
        {isSignUp ? (
          <p className="text-center text-sm text-muted-foreground">
            Already set up?{' '}
            <Link href="/admin/sign-in" className="font-medium text-foreground underline underline-offset-4">
              Sign in
            </Link>
          </p>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            First time here?{' '}
            <Link href="/admin/setup" className="font-medium text-foreground underline underline-offset-4">
              Sign up
            </Link>
          </p>
        )}
      </div>
    </main>
  )
}
