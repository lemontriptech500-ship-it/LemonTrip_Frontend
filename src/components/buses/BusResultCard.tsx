'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Heart } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { useWishlistStore } from '@/store/wishlistStore'
import type { BusOption } from '@/data/buses'

interface BusResultCardProps {
  bus: BusOption
  travelDate?: string
}

function parseBusPrice(price: string): number {
  const match = price.match(/[\d,]+/)
  if (!match) return 0
  return Number(match[0].replace(/,/g, '')) || 0
}

export function BusResultCard({ bus, travelDate }: BusResultCardProps) {
  const { toggleItem, isWishlisted, hasHydrated } = useWishlistStore()
  const wishlistId = `bus-${bus.id}`
  const wishlisted = hasHydrated && isWishlisted(wishlistId)

  const handleToggleWishlist = () => {
    toggleItem({
      id: wishlistId,
      type: 'bus',
      name: bus.operator,
      description: `${bus.from} → ${bus.to} · ${bus.departure}–${bus.arrival} · ${bus.busType}`,
      price: parseBusPrice(bus.price),
      details: {
        busId: bus.id,
        from: bus.from,
        to: bus.to,
        departure: bus.departure,
        arrival: bus.arrival,
      },
    })
  }

  return (
    <Card className="relative flex flex-col gap-4 lg:grid lg:grid-cols-[1.1fr_1.6fr_0.8fr] lg:items-center rounded-[20px] border border-black/5 bg-white shadow-[0_12px_32px_-18px_rgba(4,45,27,0.45)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(4,45,27,0.6)]">
      <button
        type="button"
        onClick={handleToggleWishlist}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wishlisted}
        className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] transition hover:border-[var(--color-error)] hover:text-[var(--color-error)]"
      >
        <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} className={wishlisted ? 'text-[var(--color-error)]' : ''} />
      </button>

      <div className="flex items-start justify-between gap-3 pr-10 lg:flex-col lg:pr-0">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
            <Image src="/Modern Coach Bus by a Grand Mosque.png" alt="" fill sizes="56px" className="object-cover" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[var(--color-text-primary)]">{bus.operator}</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">{bus.busType}</p>
          </div>
        </div>
        <span className="text-xs font-semibold text-[var(--green-2)]">{bus.seatsLeft} seats left</span>
      </div>

      <div className="flex items-center justify-between gap-3 py-3 lg:px-4">
        <div>
          <p className="text-2xl font-extrabold text-[var(--color-text-primary)]">{bus.departure}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">{bus.from}</p>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1 text-xs text-[var(--color-text-secondary)]">
          <Clock size={14} />
          <span>{bus.duration}</span>
          <div className="h-px w-full bg-[var(--color-border)]" />
        </div>
        <div className="text-right">
          <p className="text-2xl font-extrabold text-[var(--color-text-primary)]">{bus.arrival}</p>
          <p className="text-sm text-[var(--color-text-secondary)]">{bus.to}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border-light)] pt-4 lg:flex-col lg:items-end lg:border-t-0 lg:pr-10 lg:pt-0">
        <span className="text-xl font-extrabold text-[var(--green-dark)]">{bus.price}</span>
        <Button variant="ghost" className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-2 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2" size="md" icon={<ArrowRight size={15} />} iconPosition="right" asChild>
          <Link href={`/buses/${bus.id}${travelDate ? `?travelDate=${encodeURIComponent(travelDate)}` : ''}`}>View ride</Link>
        </Button>
      </div>
    </Card>
  )
}
