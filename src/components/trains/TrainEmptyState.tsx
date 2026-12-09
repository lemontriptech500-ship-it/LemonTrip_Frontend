import React from 'react'
import { AlertCircle, SlidersHorizontal, TrainFront } from 'lucide-react'
import { Button } from '@/components/ui'

interface TrainEmptyStateProps {
  kind: 'error' | 'none' | 'filtered'
  message?: string
  route?: string
  onRetry?: () => void
  onResetFilters?: () => void
  onPrevDay?: () => void
  onNextDay?: () => void
}

export function TrainEmptyState({ kind, message, route, onRetry, onResetFilters, onPrevDay, onNextDay }: TrainEmptyStateProps) {
  const Icon = kind === 'error' ? AlertCircle : kind === 'filtered' ? SlidersHorizontal : TrainFront
  const title = kind === 'error' ? 'We couldn’t load trains' : kind === 'filtered' ? 'No trains match these filters' : `No trains found${route ? ` for ${route}` : ''}`
  const body =
    kind === 'error'
      ? message || 'The train catalog is unavailable right now. Try again in a moment.'
      : kind === 'filtered'
        ? 'Remove a filter or two to see more trains.'
        : 'Check the station names, or try the day before or after.'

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
        {kind === 'none' && onPrevDay && <Button variant="outline" onClick={onPrevDay}>Search previous day</Button>}
        {kind === 'none' && onNextDay && <Button onClick={onNextDay}>Search next day</Button>}
      </div>
    </div>
  )
}
