'use client'

import React, { useState } from 'react'
import { Check, ChevronDown, Moon, Sun, Sunrise, Sunset, X } from 'lucide-react'
import type { TrainFiltersState } from '@/hooks/useTrainFilters'
import { cn, formatCurrency } from '@/lib/utils'
import { TIME_SLOTS, TimeBucket, TrainView, classLabel, timeBucket } from './trainDisplay'

interface TrainFiltersProps {
  /** Every train for the search (unfiltered) — used for counts and the price range. */
  trains: TrainView[]
  filters: TrainFiltersState
  updateFilter: <K extends keyof TrainFiltersState>(key: K, value: TrainFiltersState[K]) => void
  resetFilters: () => void
  activeFilterCount: number
  priceBounds: { min: number; max: number }
}

const SLOT_ICONS: Record<TimeBucket, typeof Sun> = { early_morning: Sunrise, morning: Sun, afternoon: Sunset, evening: Moon }
const toggle = <T,>(list: T[], value: T, on: boolean) => (on ? [...list, value] : list.filter((v) => v !== value))

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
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

function OptionRow({ label, checked, onChange, count }: { label: string; checked: boolean; onChange: (on: boolean) => void; count: number }) {
  const disabled = count === 0 && !checked
  return (
    <label className={cn('flex cursor-pointer items-center gap-3 py-1.5 text-sm', disabled && 'cursor-not-allowed opacity-45')}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          'flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--green-2)] peer-focus-visible:ring-offset-2',
          checked ? 'border-[var(--green-2)] bg-[var(--green-2)] text-white' : 'border-[var(--color-border-strong)] bg-white'
        )}
      >
        {checked && <Check size={12} strokeWidth={3} />}
      </span>
      <span className="flex-1 text-[var(--color-text-primary)]">{label}</span>
      <span className="w-6 text-right text-xs tabular-nums text-[var(--color-text-muted)]">{count}</span>
    </label>
  )
}

function TimeTiles({ value, onToggle, countFor }: { value: TimeBucket[]; onToggle: (slot: TimeBucket, on: boolean) => void; countFor: (slot: TimeBucket) => number }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {TIME_SLOTS.map(({ id, label, range }) => {
        const Icon = SLOT_ICONS[id]
        const selected = value.includes(id)
        const empty = countFor(id) === 0 && !selected
        return (
          <button
            key={id}
            type="button"
            disabled={empty}
            aria-pressed={selected}
            onClick={() => onToggle(id, !selected)}
            className={cn(
              'flex flex-col items-start gap-1 rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
              selected ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white' : 'border-[var(--color-border)] bg-white hover:border-[var(--green-2)]',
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
  )
}

export function TrainFilters({ trains, filters, updateFilter, resetFilters, activeFilterCount, priceBounds }: TrainFiltersProps) {
  const classCodes = Array.from(new Set(trains.flatMap((t) => t.classes)))
  const types = Array.from(new Set(trains.map((t) => t.type)))
  const cap = Math.min(filters.maxPrice, priceBounds.max)

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="text-base font-extrabold text-[var(--color-text-primary)]">
          Filters
          {activeFilterCount > 0 && <span className="ml-2 rounded-full bg-[var(--green-dark)] px-2 py-0.5 align-middle text-[11px] font-bold text-white">{activeFilterCount}</span>}
        </h2>
        {activeFilterCount > 0 && (
          <button type="button" onClick={resetFilters} className="text-sm font-semibold text-[var(--green-2)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]">
            Clear all
          </button>
        )}
      </div>

      <Section title="Class">
        {classCodes.map((c) => (
          <OptionRow
            key={c}
            label={classLabel(c) === c ? c : `${c} · ${classLabel(c)}`}
            checked={filters.classes.includes(c)}
            onChange={(on) => updateFilter('classes', toggle(filters.classes, c, on))}
            count={trains.filter((t) => t.classes.includes(c)).length}
          />
        ))}
      </Section>

      <Section title="Departure time">
        <TimeTiles value={filters.departureTime} onToggle={(s, on) => updateFilter('departureTime', toggle(filters.departureTime, s, on))} countFor={(s) => trains.filter((t) => timeBucket(t.departure) === s).length} />
      </Section>

      <Section title="Arrival time">
        <TimeTiles value={filters.arrivalTime} onToggle={(s, on) => updateFilter('arrivalTime', toggle(filters.arrivalTime, s, on))} countFor={(s) => trains.filter((t) => timeBucket(t.arrival) === s).length} />
      </Section>

      {priceBounds.max > priceBounds.min && (
        <Section title="Starting fare">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-[var(--color-text-muted)]">Up to</span>
            <span className="font-extrabold text-[var(--green-dark)]">{formatCurrency(cap)}</span>
          </div>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={100}
            value={cap}
            onChange={(e) => updateFilter('maxPrice', Number(e.target.value))}
            aria-label="Maximum starting fare"
            className="mt-3 h-1.5 w-full cursor-pointer accent-[var(--green-2)]"
          />
          <div className="mt-1.5 flex justify-between text-xs text-[var(--color-text-muted)]">
            <span>{formatCurrency(priceBounds.min)}</span>
            <span>{formatCurrency(priceBounds.max)}</span>
          </div>
        </Section>
      )}

      {types.length > 1 && (
        <Section title="Train type">
          {types.map((t) => (
            <OptionRow key={t} label={t} checked={filters.types.includes(t)} onChange={(on) => updateFilter('types', toggle(filters.types, t, on))} count={trains.filter((x) => x.type === t).length} />
          ))}
        </Section>
      )}
    </div>
  )
}

interface TrainMobileFiltersProps extends TrainFiltersProps {
  isOpen: boolean
  onClose: () => void
  resultCount: number
}

export function TrainMobileFilters({ isOpen, onClose, resultCount, ...filterProps }: TrainMobileFiltersProps) {
  const closeRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null
  const hasFilters = filterProps.activeFilterCount > 0

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      <button type="button" className="absolute inset-0 bg-[rgba(16,35,26,0.5)] backdrop-blur-sm" aria-label="Close filters" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-labelledby="train-mobile-filters-title" className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[var(--radius-2xl)] bg-[var(--color-background)] shadow-2xl">
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 id="train-mobile-filters-title" className="text-base font-extrabold text-[var(--color-text-primary)]">Filters</h2>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]">
            <X size={18} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3">
          <TrainFilters {...filterProps} />
        </div>
        <div className="flex gap-3 border-t border-[var(--color-border)] bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button type="button" onClick={filterProps.resetFilters} disabled={!hasFilters} className={cn('h-11 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-5 text-sm font-bold', !hasFilters && 'opacity-40')}>
            Clear
          </button>
          <button type="button" onClick={onClose} className="h-11 flex-1 rounded-[var(--radius-md)] bg-[var(--yellow)] text-sm font-bold text-[var(--green-dark)]">
            Show {resultCount} {resultCount === 1 ? 'train' : 'trains'}
          </button>
        </div>
      </div>
    </div>
  )
}
