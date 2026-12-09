'use client'

import React from 'react'
import { X } from 'lucide-react'
import type { Hotel, HotelFiltersState, HotelSortOption } from '@/types/hotels'
import { PROPERTY_TYPE_LABELS } from '@/types/hotels'
import { getHotelStartingPrice } from '@/lib/hotelUtils'
import { cn, formatCurrency } from '@/lib/utils'

interface HotelResultsHeaderProps {
  title: string
  subtitle: string
  totalResults: number
  filteredCount: number
  sortOption: HotelSortOption
  onSortChange: (value: HotelSortOption) => void
  highlights: { cheapest: Hotel; topRated: Hotel } | null
  filters: HotelFiltersState
  updateFilter: <K extends keyof HotelFiltersState>(key: K, value: HotelFiltersState[K]) => void
  resetFilters: () => void
  activeFilterCount: number
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

export function HotelResultsHeader({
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
}: HotelResultsHeaderProps) {
  const tabs: { id: HotelSortOption; label: string; meta?: string }[] = [
    { id: 'recommended', label: 'Recommended' },
    {
      id: 'price_asc',
      label: 'Lowest price',
      meta: highlights ? `from ${formatCurrency(getHotelStartingPrice(highlights.cheapest), highlights.cheapest.currency)}` : undefined,
    },
    { id: 'rating_desc', label: 'Guest rating', meta: highlights ? `up to ${highlights.topRated.guestRating.toFixed(1)} / 5` : undefined },
    { id: 'star_desc', label: 'Star rating' },
  ]

  const chips = [
    { key: 'cancel', label: 'Free cancellation', active: filters.refundable === true, onClick: () => updateFilter('refundable', filters.refundable === true ? null : true) },
    { key: 'breakfast', label: 'Breakfast included', active: filters.mealPlan.includes('breakfast'), onClick: () => updateFilter('mealPlan', toggle(filters.mealPlan, 'breakfast')) },
    { key: 'rating', label: '4.0+ rated', active: filters.guestRatingMin === 4, onClick: () => updateFilter('guestRatingMin', filters.guestRatingMin === 4 ? null : 4) },
    { key: 'pool', label: 'Pool', active: filters.amenities.includes('pool'), onClick: () => updateFilter('amenities', toggle(filters.amenities, 'pool')) },
    { key: 'wifi', label: 'Free Wi-Fi', active: filters.amenities.includes('wifi'), onClick: () => updateFilter('amenities', toggle(filters.amenities, 'wifi')) },
  ]

  return (
    <div className="mb-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-2xl">{title}</h1>
          <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{subtitle}</p>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)]" aria-live="polite">
          <span className="font-bold text-[var(--color-text-primary)]">{filteredCount}</span> {filteredCount === 1 ? 'stay' : 'stays'}
          {filteredCount !== totalResults && ` of ${totalResults}`}
        </p>
      </div>

      <div role="radiogroup" aria-label="Sort stays" className="hide-scrollbar flex gap-2 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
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
                'min-w-[120px] flex-1 rounded-[var(--radius-md)] px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                selected ? 'bg-[var(--green-dark)] text-white' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-background-soft)]'
              )}
            >
              <span className="block whitespace-nowrap text-sm font-bold">{t.label}</span>
              {t.meta && <span className={cn('block whitespace-nowrap text-xs', selected ? 'text-white/75' : 'text-[var(--color-text-muted)]')}>{t.meta}</span>}
            </button>
          )
        })}
        <label className="hidden min-w-[130px] items-center px-3 text-sm text-[var(--color-text-secondary)] xl:flex">
          <span className="sr-only">More sort options</span>
          <select
            value={sortOption === 'price_desc' || sortOption === 'reviews_desc' ? sortOption : ''}
            onChange={(e) => e.target.value && onSortChange(e.target.value as HotelSortOption)}
            className="w-full cursor-pointer bg-transparent font-semibold focus:outline-none"
          >
            <option value="">More sorting</option>
            <option value="price_desc">Highest price</option>
            <option value="reviews_desc">Most reviewed</option>
          </select>
        </label>
      </div>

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
        {filters.propertyType.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => updateFilter('propertyType', filters.propertyType.filter((x) => x !== p))}
            aria-label={`Remove ${PROPERTY_TYPE_LABELS[p]} filter`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--green-dark)] bg-[var(--green-dark)] py-1.5 pl-3.5 pr-2.5 text-[13px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            {PROPERTY_TYPE_LABELS[p]}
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