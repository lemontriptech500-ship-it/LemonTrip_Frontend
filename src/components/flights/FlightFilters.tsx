'use client'

import React, { useState } from 'react'
import { Check, ChevronDown, Moon, Sun, Sunrise, Sunset } from 'lucide-react'
import { Flight, FlightFiltersState } from '@/types/flights'
import { cn } from '@/lib/utils'
import { formatPrice, timeBucket, TimeBucket } from './flightFormat'

interface FlightFiltersProps {
  /** Every flight returned for the search (unfiltered) — used for counts and price bounds. */
  flights: Flight[]
  filters: FlightFiltersState
  updateFilter: <K extends keyof FlightFiltersState>(key: K, value: FlightFiltersState[K]) => void
  resetFilters: () => void
  priceBounds: { min: number; max: number }
  activeFilterCount: number
}

const TIME_SLOTS: { id: TimeBucket; label: string; range: string; Icon: typeof Sun }[] = [
  { id: 'early_morning', label: 'Early morning', range: 'Before 6 AM', Icon: Sunrise },
  { id: 'morning', label: 'Morning', range: '6 AM – 12 PM', Icon: Sun },
  { id: 'afternoon', label: 'Afternoon', range: '12 PM – 6 PM', Icon: Sunset },
  { id: 'evening', label: 'Evening', range: 'After 6 PM', Icon: Moon },
]

const toggle = <T,>(list: T[], value: T, on: boolean) => (on ? [...list, value] : list.filter((v) => v !== value))

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="border-b border-[var(--color-border)] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--green-2)]"
      >
        {title}
        <ChevronDown size={16} className={cn('text-[var(--color-text-muted)] transition-transform', !open && '-rotate-90')} aria-hidden="true" />
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </section>
  )
}

function OptionRow({
  label,
  checked,
  onChange,
  count,
  hint,
  radio,
  name,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  count?: number
  hint?: string
  radio?: boolean
  name?: string
}) {
  const disabled = count === 0 && !checked
  return (
    <label className={cn('flex cursor-pointer items-center gap-3 rounded-lg py-1.5 text-sm', disabled && 'cursor-not-allowed opacity-45')}>
      <input
        type={radio ? 'radio' : 'checkbox'}
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          'flex h-[18px] w-[18px] shrink-0 items-center justify-center border-[1.5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--green-2)] peer-focus-visible:ring-offset-2',
          radio ? 'rounded-full' : 'rounded-[5px]',
          checked ? 'border-[var(--green-2)] bg-[var(--green-2)] text-white' : 'border-[var(--color-border-strong)] bg-white'
        )}
      >
        {checked && (radio ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : <Check size={12} strokeWidth={3} />)}
      </span>
      <span className="flex-1 text-[var(--color-text-primary)]">{label}</span>
      {hint && <span className="text-xs text-[var(--color-text-muted)]">{hint}</span>}
      {count !== undefined && <span className="w-6 text-right text-xs tabular-nums text-[var(--color-text-muted)]">{count}</span>}
    </label>
  )
}

export function FlightFilters({ flights, filters, updateFilter, resetFilters, priceBounds, activeFilterCount }: FlightFiltersProps) {
  const [showAllAirlines, setShowAllAirlines] = useState(false)

  const stopCount = (n: number) => flights.filter((f) => (f.stops >= 2 ? 2 : f.stops) === n).length
  const minForStops = (n: number) => {
    const list = flights.filter((f) => (f.stops >= 2 ? 2 : f.stops) === n)
    return list.length ? formatPrice(Math.min(...list.map((f) => f.price)), list[0].currency) : undefined
  }
  const slotCount = (slot: TimeBucket) => flights.filter((f) => timeBucket(f.departureTime) === slot).length

  const airlines = Array.from(new Set(flights.map((f) => f.airline)))
    .map((name) => ({
      name,
      count: flights.filter((f) => f.airline === name).length,
      min: Math.min(...flights.filter((f) => f.airline === name).map((f) => f.price)),
    }))
    .sort((a, b) => b.count - a.count)
  const visibleAirlines = showAllAirlines ? airlines : airlines.slice(0, 6)
  const currency = flights[0]?.currency ?? 'INR'

  const cap = Math.min(filters.priceRange[1], priceBounds.max)
  const refundableCount = flights.filter((f) => f.refundable).length

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="text-base font-extrabold text-[var(--color-text-primary)]">
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 rounded-full bg-[var(--green-dark)] px-2 py-0.5 align-middle text-[11px] font-bold text-white">{activeFilterCount}</span>
          )}
        </h2>
        {activeFilterCount > 0 && (
          <button type="button" onClick={resetFilters} className="text-sm font-semibold text-[var(--green-2)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]">
            Clear all
          </button>
        )}
      </div>

      <Section title="Stops">
        {[0, 1, 2].map((n) => (
          <OptionRow
            key={n}
            label={n === 0 ? 'Non-stop' : n === 1 ? '1 stop' : '2+ stops'}
            checked={filters.stops.includes(n)}
            onChange={(on) => updateFilter('stops', toggle(filters.stops, n, on))}
            count={stopCount(n)}
            hint={minForStops(n)}
          />
        ))}
      </Section>

      <Section title="Departure time">
        <div className="grid grid-cols-2 gap-2">
          {TIME_SLOTS.map(({ id, label, range, Icon }) => {
            const selected = filters.departureTime.includes(id)
            const empty = slotCount(id) === 0 && !selected
            return (
              <button
                key={id}
                type="button"
                disabled={empty}
                aria-pressed={selected}
                onClick={() => updateFilter('departureTime', toggle(filters.departureTime, id, !selected))}
                className={cn(
                  'flex flex-col items-start gap-1 rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                  selected
                    ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white'
                    : 'border-[var(--color-border)] bg-white hover:border-[var(--green-2)]',
                  empty && 'cursor-not-allowed opacity-45 hover:border-[var(--color-border)]'
                )}
              >
                <Icon size={18} className={selected ? 'text-[var(--yellow)]' : 'text-[var(--green-2)]'} aria-hidden="true" />
                <span className="text-[13px] font-bold leading-tight">{label}</span>
                <span className={cn('text-[11px] leading-tight', selected ? 'text-white/75' : 'text-[var(--color-text-muted)]')}>{range}</span>
              </button>
            )
          })}
        </div>
      </Section>

      {priceBounds.max > priceBounds.min && (
        <Section title="Price per traveller">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-[var(--color-text-muted)]">Up to</span>
            <span className="font-extrabold text-[var(--green-dark)]">{formatPrice(cap, currency)}</span>
          </div>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={500}
            value={cap}
            onChange={(e) => updateFilter('priceRange', [0, Number(e.target.value)])}
            aria-label="Maximum price"
            className="mt-3 h-1.5 w-full cursor-pointer accent-[var(--green-2)]"
          />
          <div className="mt-1.5 flex justify-between text-xs text-[var(--color-text-muted)]">
            <span>{formatPrice(priceBounds.min, currency)}</span>
            <span>{formatPrice(priceBounds.max, currency)}</span>
          </div>
        </Section>
      )}

      <Section title="Airlines">
        {visibleAirlines.map((a) => (
          <OptionRow
            key={a.name}
            label={a.name}
            checked={filters.airlines.includes(a.name)}
            onChange={(on) => updateFilter('airlines', toggle(filters.airlines, a.name, on))}
            count={a.count}
            hint={formatPrice(a.min, currency)}
          />
        ))}
        {airlines.length > 6 && (
          <button type="button" onClick={() => setShowAllAirlines((v) => !v)} className="mt-1 text-sm font-semibold text-[var(--green-2)] hover:underline">
            {showAllAirlines ? 'Show fewer' : `Show ${airlines.length - 6} more`}
          </button>
        )}
      </Section>

      <Section title="Fare type">
        <OptionRow radio name="refundable" label="All fares" checked={filters.refundable === null} onChange={() => updateFilter('refundable', null)} />
        <OptionRow radio name="refundable" label="Refundable" checked={filters.refundable === true} onChange={() => updateFilter('refundable', true)} count={refundableCount} />
        <OptionRow radio name="refundable" label="Non-refundable" checked={filters.refundable === false} onChange={() => updateFilter('refundable', false)} count={flights.length - refundableCount} />
      </Section>
    </div>
  )
}