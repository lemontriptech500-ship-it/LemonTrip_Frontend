import React from 'react'
import { Building2, SlidersHorizontal, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui'

interface HotelEmptyStateProps {
  kind: 'error' | 'none' | 'filtered'
  message?: string
  destination?: string
  onRetry?: () => void
  onResetFilters?: () => void
  onChangeSearch?: () => void
}

export function HotelEmptyState({ kind, message, destination, onRetry, onResetFilters, onChangeSearch }: HotelEmptyStateProps) {
  const Icon = kind === 'error' ? AlertCircle : kind === 'filtered' ? SlidersHorizontal : Building2
  const title =
    kind === 'error' ? 'We couldn’t load hotels' : kind === 'filtered' ? 'No stays match these filters' : `No stays found${destination ? ` in ${destination}` : ''}`
  const body =
    kind === 'error'
      ? message || 'Something went wrong while searching. Try again in a moment.'
      : kind === 'filtered'
        ? 'Remove a filter or two to see more properties.'
        : 'Try a nearby city, different dates, or fewer rooms.'

  return (
    <div className="flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--green-2)]">
        <Icon size={24} aria-hidden="true" />
      </div>
      <h2 className="text-lg font-extrabold text-[var(--color-text-primary)]">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-[var(--color-text-secondary)]">{body}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {kind === 'error' && onRetry && <Button onClick={onRetry}>Try again</Button>}
        {kind === 'filtered' && onResetFilters && <Button onClick={onResetFilters}>Clear all filters</Button>}
        {kind === 'none' && onChangeSearch && <Button onClick={onChangeSearch}>Change search</Button>}
      </div>
    </div>
  )
}
