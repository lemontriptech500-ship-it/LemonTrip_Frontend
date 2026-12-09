'use client'

import React from 'react'
import { cn, formatCurrency } from '@/lib/utils'
import type { TrainFiltersState, TrainSortOption } from '@/hooks/useTrainFilters'
import type { TrainView } from './trainDisplay'

interface TrainResultsHeaderProps {
  title: string
  subtitle: string
  totalResults: number
  filteredCount: number
  sortOption: TrainSortOption
  onSortChange: (value: TrainSortOption) => void
  highlights: { cheapest: TrainView | null; fastest: TrainView | null; earliest: TrainView } | null
  filters: TrainFiltersState
  updateFilter: <K extends keyof TrainFiltersState>(key: K, value: TrainFiltersState[K]) => void
  resetFilters: () => void
  activeFilterCount: number
  acClassCodes: string[]
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

export function TrainResultsHeader({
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
  acClassCodes,
}: TrainResultsHeaderProps) {
  const tabs: { id: TrainSortOption; label: string; meta?: string }[] = [
    { id: 'recommended', label: 'Recommended' },
    { id: 'price_asc', label: 'Cheapest', meta: highlights?.cheapest ? `from ${formatCurrency(highlights.cheapest.fare)}` : undefined },
    { id: 'duration_asc', label: 'Fastest', meta: highlights?.fastest ? highlights.fastest.duration : undefined },
    { id: 'departure_asc', label: 'Earliest', meta: highlights ? `${highlights.earliest.departure} departure` : undefined },
    { id: 'departure_desc', label: 'Latest' },
  ]

  const acActive = acClassCodes.length > 0 && acClassCodes.every((c) => filters.classes.includes(c))
  const chips = [
    {
      key: 'ac',
      label: 'AC classes',
      active: acActive,
      hidden: acClassCodes.length === 0,
      onClick: () => updateFilter('classes', acActive ? filters.classes.filter((c) => !acClassCodes.includes(c)) : Array.from(new Set([...filters.classes, ...acClassCodes]))),
    },
    { key: 'sleeper', label: 'Sleeper', active: filters.classes.includes('SL'), hidden: false, onClick: () => updateFilter('classes', toggle(filters.classes, 'SL')) },
    { key: 'morning', label: 'Morning departure', active: filters.departureTime.includes('morning'), hidden: false, onClick: () => updateFilter('departureTime', toggle(filters.departureTime, 'morning')) },
    { key: 'evening', label: 'Evening departure', active: filters.departureTime.includes('evening'), hidden: false, onClick: () => updateFilter('departureTime', toggle(filters.departureTime, 'evening')) },
  ].filter((c) => !c.hidden)

  return (
    <div className="mb-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-2xl">{title}</h1>
          <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{subtitle}</p>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)]" aria-live="polite">
          <span className="font-bold text-[var(--color-text-primary)]">{filteredCount}</span> {filteredCount === 1 ? 'train' : 'trains'}
          {filteredCount !== totalResults && ` of ${totalResults}`}
        </p>
      </div>

      <div role="radiogroup" aria-label="Sort trains" className="hide-scrollbar flex gap-2 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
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
                'min-w-[104px] flex-1 rounded-[var(--radius-md)] px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]',
                selected ? 'bg-[var(--green-dark)] text-white' : 'text-[var(--color-text-primary)] hover:bg-[var(--color-background-soft)]'
              )}
            >
              <span className="block whitespace-nowrap text-sm font-bold">{t.label}</span>
              {t.meta && <span className={cn('block whitespace-nowrap text-xs', selected ? 'text-white/75' : 'text-[var(--color-text-muted)]')}>{t.meta}</span>}
            </button>
          )
        })}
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
        {activeFilterCount > 0 && (
          <button type="button" onClick={resetFilters} className="px-2 text-[13px] font-semibold text-[var(--green-2)] hover:underline">
            Clear all
          </button>
        )}
      </div>
    </div>
  )
}
