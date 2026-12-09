'use client'

import React from 'react'
import { X } from 'lucide-react'
import { Flight, FlightFiltersState, SortOption } from '@/types/flights'
import { cn } from '@/lib/utils'
import { formatDuration, formatPrice } from './flightFormat'

interface Highlights {
  cheapest: Flight
  fastest: Flight
  earliest: Flight
}

interface FlightResultsHeaderProps {
  title: string
  subtitle: string
  totalResults: number
  filteredCount: number
  sortOption: SortOption
  onSortChange: (val: SortOption) => void
  highlights: Highlights | null
  filters: FlightFiltersState
  updateFilter: <K extends keyof FlightFiltersState>(key: K, value: FlightFiltersState[K]) => void
  resetFilters: () => void
  activeFilterCount: number
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

export function FlightResultsHeader({
  title,
  subtitle,
  totalResults,
  filteredCount,
  sortOption,
  onSortChange,
  highlights,
  filters,
  updateFilter,
  resetFilters,
  activeFilterCount,
}: FlightResultsHeaderProps) {
  const tabs: { id: SortOption; label: string; meta?: string }[] = [
    { id: 'recommended', label: 'Best match' },
    {
      id: 'price_asc',
      label: 'Cheapest',
      meta: highlights ? `${formatPrice(highlights.cheapest.price, highlights.cheapest.currency)} · ${formatDuration(highlights.cheapest.durationMinutes)}` : undefined,
    },
    {
      id: 'duration_asc',
      label: 'Fastest',
      meta: highlights ? `${formatPrice(highlights.fastest.price, highlights.fastest.currency)} · ${formatDuration(highlights.fastest.durationMinutes)}` : undefined,
    },
    { id: 'departure_asc', label: 'Earliest', meta: highlights ? new Date(highlights.earliest.departureTime).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' departure' : undefined },
  ]

  const chips: { key: string; label: string; active: boolean; onClick: () => void }[] = [
    { key: 'nonstop', label: 'Non-stop', active: filters.stops.includes(0), onClick: () => updateFilter('stops', toggle(filters.stops, 0)) },
    { key: 'refundable', label: 'Refundable', active: filters.refundable === true, onClick: () => updateFilter('refundable', filters.refundable === true ? null : true) },
    { key: 'morning', label: 'Morning departure', active: filters.departureTime.includes('morning'), onClick: () => updateFilter('departureTime', toggle(filters.departureTime, 'morning')) },
    { key: 'evening', label: 'Evening departure', active: filters.departureTime.includes('evening'), onClick: () => updateFilter('departureTime', toggle(filters.departureTime, 'evening')) },
  ]

  return (
    <div className="mb-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-2xl">{title}</h1>
          <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{subtitle}</p>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)]" aria-live="polite">
          <span className="font-bold text-[var(--color-text-primary)]">{filteredCount}</span>{' '}
          {filteredCount === 1 ? 'flight' : 'flights'}
          {filteredCount !== totalResults && ` of ${totalResults}`}
        </p>
      </div>

      {/* Sort tabs */}
      <div role="radiogroup" aria-label="Sort flights" className="hide-scrollbar flex gap-2 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
        {tabs.map((t) => {
          const selected = sortOption === t.id
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSortChange(t.id)}
              className={cn(
                'min-w-[112px] flex-1 rounded-[var(--radius-md)] px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                selected ? 'bg-[var(--green-dark)] text-white' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-background-soft)]'
              )}
            >
              <span className="block text-sm font-bold">{t.label}</span>
              {t.meta && <span className={cn('block whitespace-nowrap text-xs', selected ? 'text-white/75' : 'text-[var(--color-text-muted)]')}>{t.meta}</span>}
            </button>
          )
        })}
        <label className="hidden min-w-[130px] items-center px-3 text-sm text-[var(--color-text-secondary)] xl:flex">
          <span className="sr-only">More sort options</span>
          <select
            value={sortOption === 'price_desc' || sortOption === 'departure_desc' ? sortOption : ''}
            onChange={(e) => e.target.value && onSortChange(e.target.value as SortOption)}
            className="w-full cursor-pointer bg-transparent font-semibold focus:outline-none"
          >
            <option value="">More sorting</option>
            <option value="price_desc">Highest price</option>
            <option value="departure_desc">Latest departure</option>
          </select>
        </label>
      </div>

      {/* Quick filters + selected airlines */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={c.active}
            onClick={c.onClick}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
              c.active ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white' : 'border-[var(--color-border-strong)] bg-white text-[var(--color-text-primary)] hover:border-[var(--green-2)]'
            )}
          >
            {c.label}
          </button>
        ))}
        {filters.airlines.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => updateFilter('airlines', filters.airlines.filter((x) => x !== a))}
            aria-label={`Remove ${a} filter`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--green-dark)] bg-[var(--green-dark)] py-1.5 pl-3.5 pr-2.5 text-[13px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            {a}
            <X size={13} aria-hidden="true" />
          </button>
        ))}
        {activeFilterCount > 0 && (
          <button type="button" onClick={resetFilters} className="px-2 text-[13px] font-semibold text-[var(--green-2)] hover:underline">
            Clear all
          </button>
        )}
      </div>
    </div>
  )
}