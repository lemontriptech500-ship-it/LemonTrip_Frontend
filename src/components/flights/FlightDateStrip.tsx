'use client'

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatPrice, parseISODate, toISODate } from './flightFormat'

interface FlightDateStripProps {
  /** Selected departure date, YYYY-MM-DD */
  selectedDate: string
  /** Lowest fare for the selected date, taken from the current results. */
  selectedFare?: { amount: number; currency: string } | null
  onSelect: (date: string) => void
}

const DAY = 86_400_000

/** Seven-day picker around the departure date. Fares are only shown for the selected day (the only date we have data for). */
export function FlightDateStrip({ selectedDate, selectedFare, onSelect }: FlightDateStripProps) {
  const [weekShift, setWeekShift] = useState(0)
  const selected = parseISODate(selectedDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const base = Math.max(today.getTime(), selected.getTime() - 3 * DAY) + weekShift * 7 * DAY
  const start = Math.max(today.getTime(), base)
  const days = Array.from({ length: 7 }, (_, i) => new Date(start + i * DAY))
  const canGoBack = start > today.getTime()

  return (
    <nav aria-label="Change departure date" className="flex items-stretch gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
      <button
        type="button"
        onClick={() => setWeekShift((w) => w - 1)}
        disabled={!canGoBack}
        aria-label="Earlier dates"
        className="flex w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background-soft)] disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
      >
        <ChevronLeft size={18} />
      </button>

      <ul className="hide-scrollbar grid min-w-0 flex-1 auto-cols-[minmax(84px,1fr)] grid-flow-col gap-1 overflow-x-auto">
        {days.map((d) => {
          const iso = toISODate(d)
          const isSelected = iso === selectedDate
          return (
            <li key={iso}>
              <button
                type="button"
                onClick={() => onSelect(iso)}
                aria-current={isSelected ? 'date' : undefined}
                className={cn(
                  'flex h-full w-full flex-col items-center justify-center rounded-[var(--radius-md)] px-2 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                  isSelected ? 'bg-[var(--green-dark)] text-white' : 'hover:bg-[var(--color-background-soft)]'
                )}
              >
                <span className={cn('text-xs font-semibold', isSelected ? 'text-white/80' : 'text-[var(--color-text-muted)]')}>
                  {d.toLocaleDateString('en-GB', { weekday: 'short' })}
                </span>
                <span className="text-sm font-bold">{d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                <span className={cn('mt-0.5 text-xs font-bold', isSelected ? 'text-[var(--yellow)]' : 'text-[var(--color-text-muted)]')}>
                  {isSelected && selectedFare ? formatPrice(selectedFare.amount, selectedFare.currency) : isSelected ? '' : 'Check fares'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        onClick={() => setWeekShift((w) => w + 1)}
        aria-label="Later dates"
        className="flex w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:bg-[var(--color-background-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  )
}
