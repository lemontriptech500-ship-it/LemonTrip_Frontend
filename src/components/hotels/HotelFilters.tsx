'use client'

import React, { useState } from 'react'
import { Check, ChevronDown, Star, X } from 'lucide-react'
import type { Hotel, HotelAmenity, HotelFiltersState, MealPlan, PropertyType } from '@/types/hotels'
import { AMENITY_LABELS, MEAL_PLAN_LABELS, PROPERTY_TYPE_LABELS } from '@/types/hotels'
import { getHotelStartingPrice } from '@/lib/hotelUtils'
import { cn, formatCurrency } from '@/lib/utils'

interface HotelFiltersProps {
  /** Every hotel matched by the search (unfiltered) — used for counts and the price range. */
  hotels: Hotel[]
  filters: HotelFiltersState
  updateFilter: <K extends keyof HotelFiltersState>(key: K, value: HotelFiltersState[K]) => void
  resetFilters: () => void
  hasActiveFilters: boolean
  activeFilterCount: number
  priceBounds: { min: number; max: number }
}

const STAR_OPTIONS = [5, 4, 3, 2]
const PROPERTY_OPTIONS: PropertyType[] = ['hotel', 'resort', 'boutique', 'hostel', 'villa', 'apartment']
const AMENITY_OPTIONS: HotelAmenity[] = ['wifi', 'pool', 'gym', 'spa', 'restaurant', 'parking', 'breakfast', 'airport_shuttle']
const MEAL_OPTIONS: MealPlan[] = ['room_only', 'breakfast', 'half_board', 'full_board']
const RATING_OPTIONS: { value: number | null; label: string; sub: string }[] = [
  { value: null, label: 'Any', sub: 'All stays' },
  { value: 4, label: '4.0+', sub: 'Excellent' },
  { value: 4.5, label: '4.5+', sub: 'Exceptional' },
]

function toggleValue<T>(list: T[], value: T, checked: boolean): T[] {
  return checked ? [...list, value] : list.filter((item) => item !== value)
}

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

function OptionRow({ label, checked, onChange, count, radio, name }: { label: string; checked: boolean; onChange: (checked: boolean) => void; count?: number; radio?: boolean; name?: string }) {
  const disabled = count === 0 && !checked
  return (
    <label className={cn('flex cursor-pointer items-center gap-3 py-1.5 text-sm', disabled && 'cursor-not-allowed opacity-45')}>
      <input type={radio ? 'radio' : 'checkbox'} name={name} checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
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
      {count !== undefined && <span className="w-6 text-right text-xs tabular-nums text-[var(--color-text-muted)]">{count}</span>}
    </label>
  )
}

export function HotelFilters({ hotels, filters, updateFilter, resetFilters, hasActiveFilters, activeFilterCount, priceBounds }: HotelFiltersProps) {
  const [showAllAmenities, setShowAllAmenities] = useState(false)
  const currency = hotels[0]?.currency ?? 'INR'
  const cap = Math.min(filters.priceRange[1], priceBounds.max)

  const starCount = (n: number) => hotels.filter((h) => h.starRating === n).length
  const typeCount = (t: PropertyType) => hotels.filter((h) => h.propertyType === t).length
  const amenityCount = (a: HotelAmenity) => hotels.filter((h) => h.amenities.includes(a)).length
  const mealCount = (m: MealPlan) => hotels.filter((h) => h.rooms.some((r) => r.rates.some((rate) => rate.mealPlan === m))).length
  const refundCount = (v: boolean) => hotels.filter((h) => h.rooms.some((r) => r.rates.some((rate) => rate.refundable === v))).length

  const propertyOptions = PROPERTY_OPTIONS.filter((t) => typeCount(t) > 0 || filters.propertyType.includes(t))
  const amenityOptions = AMENITY_OPTIONS.filter((a) => amenityCount(a) > 0 || filters.amenities.includes(a))
  const visibleAmenities = showAllAmenities ? amenityOptions : amenityOptions.slice(0, 5)
  const mealOptions = MEAL_OPTIONS.filter((m) => mealCount(m) > 0 || filters.mealPlan.includes(m))

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="text-base font-extrabold text-[var(--color-text-primary)]">
          Filters
          {activeFilterCount > 0 && <span className="ml-2 rounded-full bg-[var(--green-dark)] px-2 py-0.5 align-middle text-[11px] font-bold text-white">{activeFilterCount}</span>}
        </h2>
        {hasActiveFilters && (
          <button type="button" onClick={resetFilters} className="text-sm font-semibold text-[var(--green-2)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]">
            Clear all
          </button>
        )}
      </div>

      {priceBounds.max > priceBounds.min && (
        <Section title="Price per night">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-[var(--color-text-muted)]">Up to</span>
            <span className="font-extrabold text-[var(--green-dark)]">{formatCurrency(cap, currency)}</span>
          </div>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={500}
            value={cap}
            onChange={(e) => updateFilter('priceRange', [0, Number(e.target.value)])}
            aria-label="Maximum price per night"
            className="mt-3 h-1.5 w-full cursor-pointer accent-[var(--green-2)]"
          />
          <div className="mt-1.5 flex justify-between text-xs text-[var(--color-text-muted)]">
            <span>{formatCurrency(priceBounds.min, currency)}</span>
            <span>{formatCurrency(priceBounds.max, currency)}</span>
          </div>
        </Section>
      )}

      <Section title="Star rating">
        <div className="grid grid-cols-2 gap-2">
          {STAR_OPTIONS.map((stars) => {
            const selected = filters.starRating.includes(stars)
            const empty = starCount(stars) === 0 && !selected
            return (
              <button
                key={stars}
                type="button"
                disabled={empty}
                aria-pressed={selected}
                onClick={() => updateFilter('starRating', toggleValue(filters.starRating, stars, !selected))}
                className={cn(
                  'flex items-center justify-between rounded-[var(--radius-md)] border px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                  selected ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white' : 'border-[var(--color-border)] bg-white hover:border-[var(--green-2)]',
                  empty && 'cursor-not-allowed opacity-45 hover:border-[var(--color-border)]'
                )}
              >
                <span className="inline-flex items-center gap-1">
                  {stars} <Star size={13} fill="currentColor" className={selected ? 'text-[var(--yellow)]' : 'text-[var(--green-2)]'} aria-hidden="true" />
                </span>
                <span className={cn('text-xs font-medium', selected ? 'text-white/75' : 'text-[var(--color-text-muted)]')}>{starCount(stars)}</span>
              </button>
            )
          })}
        </div>
      </Section>

      <Section title="Guest rating">
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Minimum guest rating">
          {RATING_OPTIONS.map((o) => {
            const selected = filters.guestRatingMin === o.value
            return (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => updateFilter('guestRatingMin', o.value)}
                className={cn(
                  'flex flex-col items-start rounded-[var(--radius-md)] border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                  selected ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white' : 'border-[var(--color-border)] bg-white hover:border-[var(--green-2)]'
                )}
              >
                <span className="text-sm font-bold">{o.label}</span>
                <span className={cn('text-[11px]', selected ? 'text-white/75' : 'text-[var(--color-text-muted)]')}>{o.sub}</span>
              </button>
            )
          })}
        </div>
      </Section>

      <Section title="Cancellation">
        <OptionRow radio name="hotel-refundable" label="Any fare" checked={filters.refundable === null} onChange={() => updateFilter('refundable', null)} />
        <OptionRow radio name="hotel-refundable" label="Free cancellation" checked={filters.refundable === true} onChange={() => updateFilter('refundable', true)} count={refundCount(true)} />
        <OptionRow radio name="hotel-refundable" label="Non-refundable" checked={filters.refundable === false} onChange={() => updateFilter('refundable', false)} count={refundCount(false)} />
      </Section>

      {mealOptions.length > 0 && (
        <Section title="Meals">
          {mealOptions.map((m) => (
            <OptionRow key={m} label={MEAL_PLAN_LABELS[m]} checked={filters.mealPlan.includes(m)} onChange={(on) => updateFilter('mealPlan', toggleValue(filters.mealPlan, m, on))} count={mealCount(m)} />
          ))}
        </Section>
      )}

      {propertyOptions.length > 0 && (
        <Section title="Property type">
          {propertyOptions.map((t) => (
            <OptionRow key={t} label={PROPERTY_TYPE_LABELS[t]} checked={filters.propertyType.includes(t)} onChange={(on) => updateFilter('propertyType', toggleValue(filters.propertyType, t, on))} count={typeCount(t)} />
          ))}
        </Section>
      )}

      {amenityOptions.length > 0 && (
        <Section title="Amenities">
          {visibleAmenities.map((a) => (
            <OptionRow key={a} label={AMENITY_LABELS[a]} checked={filters.amenities.includes(a)} onChange={(on) => updateFilter('amenities', toggleValue(filters.amenities, a, on))} count={amenityCount(a)} />
          ))}
          {amenityOptions.length > 5 && (
            <button type="button" onClick={() => setShowAllAmenities((v) => !v)} className="mt-1 text-sm font-semibold text-[var(--green-2)] hover:underline">
              {showAllAmenities ? 'Show fewer' : `Show ${amenityOptions.length - 5} more`}
            </button>
          )}
        </Section>
      )}
    </div>
  )
}

interface HotelMobileFiltersProps extends HotelFiltersProps {
  isOpen: boolean
  onClose: () => void
  resultCount: number
}

/** Bottom-sheet filter drawer for small screens (keeps focus handling, Escape and scroll lock). */
export function HotelMobileFilters({ isOpen, onClose, resultCount, ...filterProps }: HotelMobileFiltersProps) {
  const closeButtonRef = React.useRef<HTMLButtonElement>(null)
  const previouslyFocusedElement = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    previouslyFocusedElement.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocusedElement.current?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      <button type="button" className="absolute inset-0 bg-[rgba(16,35,26,0.5)] backdrop-blur-sm" aria-label="Close filters" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-labelledby="hotel-mobile-filters-title" className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[var(--radius-2xl)] bg-[var(--color-background)] shadow-2xl">
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 id="hotel-mobile-filters-title" className="text-base font-extrabold text-[var(--color-text-primary)]">Filters</h2>
          <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]">
            <X size={18} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3">
          <HotelFilters {...filterProps} />
        </div>
        <div className="flex gap-3 border-t border-[var(--color-border)] bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={filterProps.resetFilters} disabled={!filterProps.hasActiveFilters} className={cn('h-11 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-5 text-sm font-bold', !filterProps.hasActiveFilters && 'opacity-40')}>
            Clear
          </button>
          <button type="button" onClick={onClose} className="h-11 flex-1 rounded-[var(--radius-md)] bg-[var(--yellow)] text-sm font-bold text-[var(--green-dark)]">
            Show {resultCount} {resultCount === 1 ? 'stay' : 'stays'}
          </button>
        </div>
      </div>
    </div>
  )
}