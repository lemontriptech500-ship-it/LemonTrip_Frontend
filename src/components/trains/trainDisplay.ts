import type { TrainOption } from '@/data/trains'

export type TimeBucket = 'early_morning' | 'morning' | 'afternoon' | 'evening'

export const TIME_SLOTS: { id: TimeBucket; label: string; range: string }[] = [
  { id: 'early_morning', label: 'Early morning', range: 'Before 6 AM' },
  { id: 'morning', label: 'Morning', range: '6 AM – 12 PM' },
  { id: 'afternoon', label: 'Afternoon', range: '12 PM – 6 PM' },
  { id: 'evening', label: 'Evening', range: 'After 6 PM' },
]

/** Standard Indian Railways class codes. Unknown codes are shown as-is. */
export const CLASS_LABELS: Record<string, string> = {
  '1A': 'AC First',
  '2A': 'AC 2 Tier',
  '3A': 'AC 3 Tier',
  '3E': 'AC 3 Economy',
  SL: 'Sleeper',
  CC: 'AC Chair Car',
  EC: 'Executive Chair Car',
  '2S': 'Second Sitting',
}
const AC_CLASSES = new Set(['1A', '2A', '3A', '3E', 'CC', 'EC'])
export const isACClass = (code: string) => AC_CLASSES.has(code)
export const classLabel = (code: string) => CLASS_LABELS[code] ?? code

/** "From INR 2,450" → 2450. Returns 0 when no number is present. */
export function parseTrainPrice(price: string): number {
  const match = price.match(/[\d,]+/)
  if (!match) return 0
  return Number(match[0].replace(/,/g, '')) || 0
}

/** "HH:MM" → minutes after midnight (NaN-safe). */
export function clockToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number)
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0)
}

/** "15h 35m", "8h", "45m" → minutes. Returns 0 when unparseable. */
export function parseDurationMinutes(duration: string): number {
  const h = duration.match(/(\d+)\s*h/i)
  const m = duration.match(/(\d+)\s*m/i)
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0)
}

export function timeBucket(hhmm: string): TimeBucket {
  const h = Math.floor(clockToMinutes(hhmm) / 60)
  if (h < 6) return 'early_morning'
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}

/** Calendar days after departure that the train arrives (0 = same day), from departure time + duration. */
export function arrivalDayOffset(train: Pick<TrainOption, 'departure' | 'duration'>): number {
  return Math.floor((clockToMinutes(train.departure) + parseDurationMinutes(train.duration)) / 1440)
}

/** Best-effort category taken from the train's name. */
export function trainType(train: Pick<TrainOption, 'name'>): string {
  const n = train.name.toLowerCase()
  if (n.includes('rajdhani')) return 'Rajdhani'
  if (n.includes('shatabdi')) return 'Shatabdi'
  if (n.includes('vande')) return 'Vande Bharat'
  if (n.includes('duronto')) return 'Duronto'
  if (n.includes('garib')) return 'Garib Rath'
  return 'Other'
}

export interface TrainView extends TrainOption {
  fare: number
  durationMinutes: number
  departureMinutes: number
  type: string
}

export const toTrainView = (t: TrainOption): TrainView => ({
  ...t,
  fare: parseTrainPrice(t.price),
  durationMinutes: parseDurationMinutes(t.duration),
  departureMinutes: clockToMinutes(t.departure),
  type: trainType(t),
})
