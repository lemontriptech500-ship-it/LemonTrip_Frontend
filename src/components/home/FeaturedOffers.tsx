import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Container, Card } from '@/components/ui'
import { featuredOffers } from '@/data/offers'
import { ArrowRight, Check, Tag } from 'lucide-react'

function getOfferHref(category: string) {
  const normalizedCategory = category.toLowerCase()
  if (normalizedCategory.includes('hotel')) return '/hotels'
  if (normalizedCategory.includes('visa')) return '/visa'
  if (normalizedCategory.includes('train')) return '/trains'
  if (normalizedCategory.includes('bus')) return '/buses'
  if (normalizedCategory.includes('package')) return '/packages'
  if (normalizedCategory.includes('flight')) return '/flights'
  return '/offers'
}

function getOfferTitle(title: string) {
  return title.replace(/^(?:up to|flat)\s+(?:₹)?[\d,]+%?\s+off(?:\s+on)?\s+/i, '')
}

/**
 * FeaturedOffers
 * ------------------------------------------------------------
 * Restyled to match the hero search card:
 *  - horizontal cards (photo left, details right), 2 per row on desktop
 *  - same white card / soft ring / deep-green shadow language as the hero
 *  - category shown as the hero's mint "check" pill (no more yellow badge)
 *  - "Book now" uses the hero SEARCH button style: solid dark green pill,
 *    uppercase, wide tracking, turns brand green on hover
 */

export function FeaturedOffers() {
  const today = new Date().toISOString().slice(0, 10)
  const activeOffers = featuredOffers.filter((offer) => !offer.validTill || offer.validTill >= today).slice(0, 4)

  return (
    <section id="featured-offers" aria-labelledby="offers-title" className="bg-[var(--color-surface)] py-6 sm:py-8 lg:pb-0 lg:pt-5">
      <Container>
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end lg:mb-2">
          <div className="min-w-0">
            <h2 id="offers-title" className="font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-none tracking-tight text-[var(--color-text-primary)]">
              Exclusive Offers
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">
              Save on your next journey with these limited-time deals.
            </p>
          </div>
          <Link href="/offers" className="mb-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--green-dark)] sm:text-sm">
            View All <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:mt-4 lg:grid-cols-2 lg:gap-5">
          {activeOffers.map((offer) => (
            <article
              key={offer.id}
              className="group flex min-w-0 flex-col gap-4 rounded-[20px] bg-white p-3 shadow-[0_12px_32px_-18px_rgba(4,45,27,0.45)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-24px_rgba(4,45,27,0.6)] sm:flex-row sm:p-3.5"
            >
              {/* Photo */}
              <div className={`relative h-44 w-full shrink-0 overflow-hidden rounded-2xl sm:h-auto sm:min-h-[190px] sm:w-[190px] ${offer.imageColor}`}>
                {offer.imageUrl ? (
                  <Image
                    src={offer.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, 190px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Tag className="absolute inset-0 m-auto text-[var(--color-text-muted)]" size={40} aria-hidden="true" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,59,36,0.35)] to-transparent" />
              </div>

              {/* Details */}
              <div className="flex min-w-0 flex-1 flex-col py-1 sm:pr-2">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f6ec] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-neutral-900">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--green-2)] text-white">
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {offer.category}
                  </span>
                  {offer.discount && (
                    <span className="shrink-0 rounded-full bg-[var(--green-dark)] px-2.5 py-1 text-xs font-extrabold text-white">
                      {offer.discount}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold leading-snug text-[var(--green-dark)]">{getOfferTitle(offer.title)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">{offer.description}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  {offer.code ? (
                    <div className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--green-2)]/40 bg-[#f3fbf6] px-3 py-2">
                      <span className="text-xs text-[var(--color-text-muted)]">Code</span>
                      <span className="break-all font-mono text-xs font-bold text-[var(--green-dark)]">{offer.code}</span>
                    </div>
                  ) : (
                    <span />
                  )}
                  <Link
                    href={getOfferHref(offer.category)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--green-dark)] px-6 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-12px_rgba(6,59,36,0.8)] transition-colors hover:bg-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--yellow)] focus-visible:ring-offset-2"
                  >
                    Book now <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}