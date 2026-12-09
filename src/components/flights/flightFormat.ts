import type { Flight } from '@/types/flights'

export const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })

export const formatDuration = (mins: number) => {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `${h}h` : `${h}h ${String(m).padStart(2, '0')}m`
}

export const formatPrice = (amount: number, currency = 'INR') => {
  try {
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `${currency} ${amount.toLocaleString()}`
  }
}

/** Whole calendar days between departure and arrival (for the "+1 day" marker). */
export const dayOffset = (dep: string, arr: string) => {
  const a = new Date(dep)
  const b = new Date(arr)
  a.setHours(0, 0, 0, 0)
  b.setHours(0, 0, 0, 0)
  return Math.round((b.getTime() - a.getTime()) / 86_400_000)
}

export const stopsLabel = (f: Pick<Flight, 'stops'>) =>
  f.stops === 0 ? 'Non-stop' : `${f.stops} stop${f.stops > 1 ? 's' : ''}`

/** Parse YYYY-MM-DD as a local date (avoids the UTC off-by-one of new Date('2026-12-16')). */
export const parseISODate = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export const toISODate = (d: Date) => {
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

export type TimeBucket = 'early_morning' | 'morning' | 'afternoon' | 'evening'

export const timeBucket = (iso: string): TimeBucket => {
  const h = new Date(iso).getHours()
  if (h < 6) return 'early_morning'
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}
