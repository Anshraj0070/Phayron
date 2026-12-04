export type SheetResult = { saved: boolean }

export async function sendToSheet(payload: Record<string, unknown>): Promise<SheetResult> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL
  if (!url) {
    console.warn('GOOGLE_SHEET_WEBHOOK_URL is not set; order was not saved to Google Sheets.')
    return { saved: false }
  }

  // Apps Script answers POST with a redirect to the script output; fetch follows it.
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow',
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  })

  const text = await res.text()
  let ok = res.ok
  try {
    ok = ok && JSON.parse(text).ok === true
  } catch {
    ok = false
  }
  if (!ok) throw new Error(`Google Sheet webhook failed (${res.status}): ${text.slice(0, 200)}`)
  return { saved: true }
}

export function makeId(prefix: string) {
  const time = Date.now().toString(36).toUpperCase().slice(-5)
  const rand = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, '0')
  return `${prefix}-${time}${rand}`
}

export function cleanText(value: unknown, max: number) {
  if (typeof value !== 'string') return ''
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max)
}
