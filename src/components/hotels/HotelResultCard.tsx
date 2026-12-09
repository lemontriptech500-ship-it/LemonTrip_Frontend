'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Coffee, Heart, MapPin, RotateCcw, Star } from 'lucide-react'
import type { Hotel, HotelSearchParams } from '@/types/hotels'
import { AMENITY_LABELS, PROPERTY_TYPE_LABELS } from '@/types/hotels'
import { calculateAccommodationTotal, getHotelStartingPrice, serializeHotelSearchParams } from '@/lib/hotelUtils'
import { formatCurrency, truncate } from '@/lib/utils'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/lib/utils'
import { hasBreakfast, hasFreeCancellation, ratingLabel } from './hotelDisplay'

interface HotelResultCardProps {
  hotel: Hotel
  nights: number
  search: HotelSearchParams
  /** Highlight such as "Lowest price" or "Top rated". */
  tags?: string[]
}

export function HotelResultCard({ hotel, nights, search, tags = [] }: HotelResultCardProps) {
  const { toggleItem, isWishlisted, hasHydrated } = useWishlistStore()
  const wishlistId = `hotel-${hotel.id}`
  const wishlisted = hasHydrated && isWishlisted(wishlistId)

  const image = hotel.images[0]
  const startingPrice = getHotelStartingPrice(hotel)
  const stayTotal = nights > 1 ? calculateAccommodationTotal(startingPrice, nights, search.rooms || 1, hotel.currency) : null
  const detailsHref = `/hotels/${hotel.id}?${serializeHotelSearchParams(search).toString()}`
  const isCatalog = hotel.supplier === 'CATALOG'
  const amenities = hotel.amenities.slice(0, 4)
  const extraAmenities = hotel.amenities.length - amenities.length
  const freeCancel = hasFreeCancellation(hotel)
  const breakfast = hasBreakfast(hotel)

  const handleToggleWishlist = () => {
    toggleItem({
      id: wishlistId,
      type: 'hotel',
      name: hotel.name,
      description: `${hotel.location.area}, ${hotel.location.city}`,
      price: startingPrice,
      imageUrl: image?.url,
      details: { hotelId: hotel.id, city: hotel.location.city, propertyType: hotel.propertyType },
    })
  }

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-[0_12px_32px_-18px_rgba(4,45,27,0.45)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(4,45,27,0.6)]'
      )}
    >
      <div className="flex min-w-0 flex-col md:flex-row">
        {/* Photo */}
        <div className="relative aspect-[4/3] w-full shrink-0 bg-[var(--color-surface-secondary)] md:aspect-auto md:min-h-[230px] md:w-[280px]">
          {image ? (
            <Image src={image.url} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 280px" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-[var(--color-text-muted)]">No photo</div>
          )}
          {tags.length > 0 && (
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span key={t} className="rounded-full bg-[var(--yellow)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--green-dark)] shadow-sm">
                  {t}
                </span>
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlisted}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[var(--color-text-muted)] shadow-sm backdrop-blur-sm transition hover:text-[var(--color-error)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} className={wishlisted ? 'text-[var(--color-error)]' : ''} />
          </button>
        </div>

        {/* Details */}
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:gap-6">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <span className="font-semibold text-[var(--color-text-secondary)]">{PROPERTY_TYPE_LABELS[hotel.propertyType]}</span>
              <span className="inline-flex items-center gap-0.5 text-[var(--yellow)]" role="img" aria-label={`${hotel.starRating} star property`}>
                {Array.from({ length: hotel.starRating }).map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" strokeWidth={0} className="drop-shadow-[0_0_1px_rgba(0,0,0,0.5)]" />
                ))}
              </span>
            </div>

            <h3 className="mt-1 text-lg font-extrabold leading-snug text-[var(--color-text-primary)]">{hotel.name}</h3>
            <p className="mt-1 flex items-start gap-1.5 text-sm text-[var(--color-text-secondary)]">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[var(--green-2)]" aria-hidden="true" />
              <span>{hotel.location.area}, {hotel.location.city}</span>
            </p>
            <p className="mt-2 hidden text-sm leading-relaxed text-[var(--color-text-secondary)] sm:block">{truncate(hotel.description, 110)}</p>

            {amenities.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {amenities.map((a) => (
                  <li key={a} className="rounded-[var(--radius-sm)] bg-[var(--color-background-soft)] px-2 py-0.5 text-xs font-medium text-[var(--color-text-secondary)]">
                    {AMENITY_LABELS[a]}
                  </li>
                ))}
                {extraAmenities > 0 && <li className="px-1 py-0.5 text-xs font-semibold text-[var(--green-2)]">+{extraAmenities} more</li>}
              </ul>
            )}

            {(freeCancel || breakfast) && (
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[var(--green-2)]">
                {freeCancel && (
                  <li className="inline-flex items-center gap-1.5"><RotateCcw size={13} aria-hidden="true" /> Free cancellation available</li>
                )}
                {breakfast && (
                  <li className="inline-flex items-center gap-1.5"><Coffee size={13} aria-hidden="true" /> Breakfast options</li>
                )}
              </ul>
            )}
          </div>

          {/* Rating + price */}
          <div className="flex shrink-0 items-end justify-between gap-3 border-t border-dashed border-[var(--color-border)] pt-4 lg:w-44 lg:flex-col lg:items-end lg:border-0 lg:pt-0">
            <div className="flex items-center gap-2 lg:flex-row-reverse">
              <span className="flex h-9 min-w-9 items-center justify-center rounded-lg rounded-bl-none bg-[var(--green-dark)] px-1.5 text-sm font-extrabold text-white">
                {hotel.guestRating.toFixed(1)}
              </span>
              <div className="lg:text-right">
                <p className="text-sm font-bold leading-tight text-[var(--color-text-primary)]">{ratingLabel(hotel.guestRating)}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{hotel.guestReviewCount.toLocaleString('en-IN')} reviews</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-2xl font-extrabold leading-none text-[var(--green-dark)]">{formatCurrency(startingPrice, hotel.currency)}</p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">per night</p>
              {stayTotal && (
                <p className="mt-0.5 text-xs font-semibold text-[var(--color-text-secondary)]">
                  {formatCurrency(stayTotal.accommodationTotal, hotel.currency)} for {nights} nights
                </p>
              )}
              <Link
                href={isCatalog ? '#hotel-search-form' : detailsHref}
                className="mt-3 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-2 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2"
              >
                {isCatalog ? 'Check dates' : 'View rooms'} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}