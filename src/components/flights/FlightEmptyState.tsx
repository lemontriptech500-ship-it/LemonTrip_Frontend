import React from 'react'
import { PlaneTakeoff, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui'

interface FlightEmptyStateProps {
  /** true → flights exist for the search but the filters hide all of them */
  filtered: boolean
  route?: string
  onResetFilters: () => void
  onPrevDay?: () => void
  onNextDay?: () => void
}

export function FlightEmptyState({ filtered, route, onResetFilters, onPrevDay, onNextDay }: FlightEmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--green-2)]">
        {filtered ? <SlidersHorizontal size={24} aria-hidden="true" /> : <PlaneTakeoff size={24} aria-hidden="true" />}
      </div>
      <h2 className="text-lg font-extrabold text-[var(--color-text-primary)]">
        {filtered ? 'No flights match these filters' : `No flights found${route ? ` for ${route}` : ''}`}
      </h2>
      <p className="mt-2 max-w-sm text-sm text-[var(--color-text-secondary)]">
        {filtered
          ? 'Remove a filter or two to see more options.'
          : 'There are no flights on this date. Try the day before or after, or change your cities above.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {filtered ? (
          <Button onClick={onResetFilters}>Clear all filters</Button>
        ) : (
          <>
            {onPrevDay && <Button variant="outline" onClick={onPrevDay}>Search previous day</Button>}
            {onNextDay && <Button onClick={onNextDay}>Search next day</Button>}
          </>
        )}
      </div>
    </div>
  )
}
