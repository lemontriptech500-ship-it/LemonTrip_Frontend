'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Briefcase, ChevronDown, Heart, RotateCcw, Ban } from 'lucide-react'
import { Flight } from '@/types/flights'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/lib/utils'
import { dayOffset, formatDuration, formatPrice, formatTime, stopsLabel } from './flightFormat'

interface FlightResultCardProps {
  flight: Flight
  /** Small highlight shown on the card corner, e.g. "Cheapest" or "Fastest". */
  tags?: string[]
}

export function FlightResultCard({ flight, tags = [] }: FlightResultCardProps) {
  const { toggleItem, isWishlisted, hasHydrated } = useWishlistStore()
  const [open, setOpen] = useState(false)
  const wishlistId = `flight-${flight.id}`
  const wishlisted = hasHydrated && isWishlisted(wishlistId)
  const nextDay = dayOffset(flight.departureTime, flight.arrivalTime)
  const detailsId = `flight-details-${flight.id}`

  const handleToggleWishlist = () => {
    toggleItem({
      id: wishlistId,
      type: 'flight',
      name: `${flight.airline} ${flight.flightNumber}`,
      description: `${flight.origin} to ${flight.destination}, ${formatTime(flight.departureTime)}–${formatTime(flight.arrivalTime)}, ${stopsLabel(flight)}`,
      price: flight.price,
      details: {
        flightId: flight.id,
        origin: flight.origin,
        destination: flight.destination,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
      },
    })
  }

  return (
    <article
      className={cn(
        'relative rounded-[20px] border border-black/5 bg-white shadow-[0_12px_32px_-18px_rgba(4,45,27,0.45)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(4,45,27,0.6)]'
      )}
    >
      {tags.length > 0 && (
        <div className="absolute -top-2.5 left-4 flex gap-1.5">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-[var(--yellow)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--green-dark)] shadow-sm">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[168px_minmax(0,1fr)_190px] md:items-center md:gap-6">
        {/* Airline */}
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-sm font-extrabold text-[var(--green-dark)]"
          >
            {flight.airlineCode}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[var(--color-text-primary)]">{flight.airline}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{flight.flightNumber}</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-5">
          <div>
            <p className="text-2xl font-extrabold leading-none tracking-tight text-[var(--color-text-primary)]">{formatTime(flight.departureTime)}</p>
            <p className="mt-1 text-sm font-semibold text-[var(--color-text-secondary)]">{flight.origin}</p>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-semibold text-[var(--color-text-secondary)]">{formatDuration(flight.durationMinutes)}</span>
            <div className="relative flex w-full items-center" aria-hidden="true">
              <span className="h-2 w-2 shrink-0 rounded-full border-2 border-[var(--green-2)] bg-white" />
              <span className="relative h-px flex-1 bg-[var(--color-border-strong)]">
                {flight.stops > 0 &&
                  Array.from({ length: Math.min(flight.stops, 3) }).map((_, i, arr) => (
                    <span
                      key={i}
                      className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--yellow)] ring-2 ring-white"
                      style={{ left: `${((i + 1) / (arr.length + 1)) * 100}%` }}
                    />
                  ))}
              </span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--green-2)]" />
            </div>
            <span className={cn('text-xs font-semibold', flight.stops === 0 ? 'text-[var(--green-2)]' : 'text-[var(--color-text-secondary)]')}>
              {stopsLabel(flight)}
              {flight.stopLocations && flight.stopLocations.length > 0 && (
                <span className="font-normal text-[var(--color-text-muted)]"> via {flight.stopLocations.join(', ')}</span>
              )}
            </span>
          </div>

          <div className="text-right">
            <p className="text-2xl font-extrabold leading-none tracking-tight text-[var(--color-text-primary)]">
              {formatTime(flight.arrivalTime)}
              {nextDay > 0 && <sup className="ml-1 text-[11px] font-bold text-[var(--color-error)]">+{nextDay}</sup>}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--color-text-secondary)]">{flight.destination}</p>
          </div>
        </div>

        {/* Price + action */}
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-[var(--color-border)] pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
          <div className="md:text-right">
            <p className="text-2xl font-extrabold leading-none text-[var(--green-dark)]">{formatPrice(flight.price, flight.currency)}</p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">per traveller</p>
          </div>
          <Link
            href={`/flights/${flight.id}`}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-2 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2"
          >
            View fares <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Footer strip */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--color-border)] bg-[var(--color-background-soft)] px-4 py-2.5 text-xs text-[var(--color-text-secondary)] sm:px-5">
        <span className="inline-flex items-center gap-1.5">
          <Briefcase size={13} aria-hidden="true" /> {flight.baggageAllowance}
        </span>
        <span className={cn('inline-flex items-center gap-1.5 font-semibold', flight.refundable ? 'text-[var(--green-2)]' : 'text-[var(--color-text-muted)]')}>
          {flight.refundable ? <RotateCcw size={13} aria-hidden="true" /> : <Ban size={13} aria-hidden="true" />}
          {flight.refundable ? 'Refundable' : 'Non-refundable'}
        </span>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={detailsId}
            className="inline-flex h-8 items-center gap-1 rounded-full px-3 font-semibold text-[var(--green-2)] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            Flight details
            <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-text-muted)] transition hover:bg-white hover:text-[var(--color-error)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} className={wishlisted ? 'text-[var(--color-error)]' : ''} />
          </button>
        </div>
      </div>

      {open && (
        <div id={detailsId} className="border-t border-[var(--color-border)] px-4 py-4 sm:px-5">
          {flight.segments && flight.segments.length > 0 ? (
            <ol className="flex flex-col gap-3">
              {flight.segments.map((seg, i) => (
                <li key={`${seg.flightNumber}-${i}`} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-0.5 text-sm sm:grid-cols-[150px_1fr_auto]">
                  <span className="font-semibold text-[var(--color-text-primary)]">{seg.airline} {seg.flightNumber}</span>
                  <span className="text-[var(--color-text-secondary)]">
                    {formatTime(seg.departureTime)} {seg.origin} → {formatTime(seg.arrivalTime)} {seg.destination}
                  </span>
                  <span className="text-xs text-[var(--color-text-muted)] max-sm:col-span-2">{formatDuration(seg.durationMinutes)}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-[var(--color-text-secondary)]">
              {flight.airline} {flight.flightNumber}, {flight.origin} → {flight.destination}, {formatDuration(flight.durationMinutes)} ({stopsLabel(flight).toLowerCase()}).
            </p>
          )}
          {flight.fareOptions && flight.fareOptions.length > 0 && (
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              {flight.fareOptions.length} fare options from {formatPrice(Math.min(...flight.fareOptions.map((f) => f.price)), flight.currency)}. Compare them on the next step.
            </p>
          )}
        </div>
      )}
    </article>
  )
}