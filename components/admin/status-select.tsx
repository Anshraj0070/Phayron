'use client'

import { useTransition } from 'react'
import { updateOrderStatus, updateReturnStatus } from '@/app/admin/actions'

export function StatusSelect({
  kind,
  id,
  value,
  options,
}: {
  kind: 'order' | 'return'
  id: string
  value: string
  options: readonly string[]
}) {
  const [pending, startTransition] = useTransition()

  return (
    <select
      aria-label={`Status for ${id}`}
      defaultValue={value}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value
        startTransition(async () => {
          await (kind === 'order' ? updateOrderStatus(id, next) : updateReturnStatus(id, next))
        })
      }}
      className="rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground disabled:opacity-50"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}
