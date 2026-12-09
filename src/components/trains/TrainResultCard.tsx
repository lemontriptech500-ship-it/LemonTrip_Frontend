'use client'

import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn, formatCurrency } from '@/lib/utils'
import { TrainView, arrivalDayOffset, classLabel, isACClass } from './trainDisplay'

interface TrainResultCardProps {
  train: TrainView
  tags?: string[]
  /** Passed through to the route page so the chosen date is kept. */
  journeyDate?: string
}

export function TrainResultCard({ train, tags = [], journeyDate }: TrainResultCardProps) {
  const { toggleItem, isWishlisted, hasHydrated } = useWishlistStore()
  const wishlistId = `train-${train.id}`
  const wishlisted = hasHydrated && isWishlisted(wishlistId)
  const nextDay = arrivalDayOffset(train)
  const href = `/trains/${train.id}${journeyDate ? `?journeyDate=${encodeURIComponent(journeyDate)}` : ''}`

  const handleToggleWishlist = () => {
    toggleItem({
      id: wishlistId,
      type: 'train',
      name: train.name,
      description: `${train.from} to ${train.to}, ${train.departure}–${train.arrival}, Train ${train.number}`,
      price: train.fare,
      details: { trainId: train.id, number: train.number, from: train.from, to: train.to },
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

      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[200px_minmax(0,1fr)_170px] md:items-center md:gap-6">
        {/* Train */}
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
            <Image src="/Daylight High-Speed Train and Mosque Skyline.png" alt="" fill sizes="56px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-extrabold text-[var(--color-text-primary)]">{train.name}</h2>
            <p className="text-xs text-[var(--color-text-muted)]">
              #{train.number}
              {train.type !== 'Other' && <span className="ml-2 rounded bg-[var(--color-background-soft)] px-1.5 py-0.5 font-semibold text-[var(--color-text-secondary)]">{train.type}</span>}
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-5">
          <div>
            <p className="text-2xl font-extrabold leading-none tracking-tight text-[var(--color-text-primary)]">{train.departure}</p>
            <p className="mt-1 text-sm font-semibold text-[var(--color-text-secondary)]">{train.from}</p>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-semibold text-[var(--color-text-secondary)]">{train.duration}</span>
            <div className="flex w-full items-center" aria-hidden="true">
              <span className="h-2 w-2 shrink-0 rounded-full border-2 border-[var(--green-2)] bg-white" />
              <span className="h-px flex-1 bg-[var(--color-border-strong)]" />
              <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--green-2)]" />
            </div>
            {nextDay > 0 && <span className="text-xs font-semibold text-[var(--color-text-muted)]">Arrives +{nextDay} {nextDay === 1 ? 'day' : 'days'}</span>}
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold leading-none tracking-tight text-[var(--color-text-primary)]">
              {train.arrival}
              {nextDay > 0 && <sup className="ml-1 text-[11px] font-bold text-[var(--color-error)]">+{nextDay}</sup>}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--color-text-secondary)]">{train.to}</p>
          </div>
        </div>

        {/* Price + action */}
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-[var(--color-border)] pt-4 md:flex-col md:items-end md:border-0 md:pt-0">
          <div className="md:text-right">
            {train.fare > 0 ? (
              <>
                <p className="text-xs text-[var(--color-text-muted)]">Fares from</p>
                <p className="text-2xl font-extrabold leading-none text-[var(--green-dark)]">{formatCurrency(train.fare)}</p>
              </>
            ) : (
              <p className="text-sm font-semibold text-[var(--color-text-secondary)]">{train.price}</p>
            )}
          </div>
          <Link
            href={href}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-2 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2"
          >
            View route <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Classes */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--color-border)] bg-[var(--color-background-soft)] px-4 py-2.5 sm:px-5">
        <span className="text-xs font-semibold text-[var(--color-text-muted)]">Classes</span>
        <ul className="flex flex-wrap gap-1.5">
          {train.classes.map((c) => (
            <li
              key={c}
              title={classLabel(c)}
              className={cn(
                'rounded-full border px-2.5 py-0.5 text-xs font-bold',
                isACClass(c) ? 'border-[var(--green-2)]/30 bg-white text-[var(--green-dark)]' : 'border-[var(--color-border-strong)] bg-white text-[var(--color-text-secondary)]'
              )}
            >
              {c}
              <span className="ml-1 hidden font-medium text-[var(--color-text-muted)] sm:inline">{classLabel(c) !== c ? classLabel(c) : ''}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wishlisted}
          className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-text-muted)] transition hover:bg-white hover:text-[var(--color-error)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
        >
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} className={wishlisted ? 'text-[var(--color-error)]' : ''} />
        </button>
      </div>
    </article>
  )
}
