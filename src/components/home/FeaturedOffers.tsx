import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui'
import { featuredOffers } from '@/data/offers'
import { ArrowRight, CalendarDays } from 'lucide-react'

function getOfferHref(category: string) {
  const normalizedCategory = category.toLowerCase()
  if (normalizedCategory.includes('hotel')) return '/hotels'
  if (normalizedCategory.includes('visa')) return '/visa'
  if (normalizedCategory.includes('train')) return '/trains'
  if (normalizedCategory.includes('bus')) return '/buses'
  if (normalizedCategory.includes('group')) return '/packages'
  if (normalizedCategory.includes('package')) return '/packages'
  if (normalizedCategory.includes('flight')) return '/flights'
  return '/offers'
}

function getOfferTitle(title: string) {
  return title.replace(/^(?:up to|flat)\s+(?:₹)?[\d,]+%?\s+off(?:\s+on)?\s+/i, '')
}

function getExpiryLabel(validTill?: string) {
  if (!validTill) return null
  const date = new Date(`${validTill}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Kolkata',
  })
  return `Ends ${date}`
}

function PromoCard({ offer }: { offer: (typeof featuredOffers)[number] }) {
  return (
    <article className="group flex min-h-[220px] flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_12px_30px_-24px_rgba(4,45,27,0.5)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(4,45,27,0.45)]">
      <div className="relative h-24 shrink-0 overflow-hidden bg-[var(--color-background-soft)] sm:h-28 lg:h-24">
        <Image
          src={offer.imageUrl || '/packages.png'}
          alt=""
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062c20]/55 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-black/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
          {offer.category}
        </span>
        {offer.discount && (
          <span className="absolute right-3 top-3 rounded-full bg-[#fad311] px-3 py-1 text-xs font-extrabold text-[#063b24] shadow-sm">
            {offer.discount}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold leading-snug text-[var(--color-text-primary)]">
          {getOfferTitle(offer.title)}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
          {offer.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          {offer.code ? (
            <div className="rounded-lg border border-dashed border-[var(--green-2)]/45 bg-[#f3fbf6] px-3 py-1.5">
              <span className="mr-2 text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">Code</span>
              <span className="font-mono text-xs font-bold tracking-wide text-[var(--green-dark)]">{offer.code}</span>
            </div>
          ) : <span />}
          <Link
            href={getOfferHref(offer.category)}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[var(--green-dark)] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
          >
            Book Now <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

function ExploreCard() {
  return (
    <article className="group relative isolate flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl bg-[#063b24] p-5 text-white shadow-[0_12px_30px_-24px_rgba(4,45,27,0.5)]">
      <Image
        src="/packages.png"
        alt=""
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#031f16]/95 via-[#063b24]/45 to-transparent" />
      <div className="relative z-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffe679]">Your next escape</p>
        <h3 className="mt-1.5 max-w-xs text-xl font-semibold leading-tight">A getaway made for you</h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/80">
          Find a trip that feels like yours, from quiet stays to once-in-a-lifetime journeys.
        </p>
        <Link
          href="/packages"
          className="mt-4 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#fad311] px-4 text-xs font-bold text-[#063b24] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Book Now <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export function FeaturedOffers() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  const activeOffers = featuredOffers.filter((offer) => !offer.validTill || offer.validTill >= today)
  const featuredOffer = activeOffers[0]
  const secondaryOffer = activeOffers[1]

  if (!featuredOffer) return null

  return (
    <section id="featured-offers" aria-labelledby="offers-title" className="bg-[var(--color-background-soft)] py-12 sm:py-16">
      <Container>
        <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">A little more journey for your money</p>
            <h2 id="offers-title" className="font-heading text-[clamp(2rem,4vw,3rem)] font-medium leading-tight tracking-tight text-[var(--color-text-primary)] [font-family:Georgia,'Times_New_Roman',serif]">
              Exclusive Offers
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">
              Thoughtful deals for the trips you can&apos;t stop thinking about.
            </p>
          </div>
          <Link href="/offers" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 text-sm font-semibold text-[var(--green-dark)] transition hover:border-[var(--green-2)] hover:bg-[#f3fbf6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]">
            Explore all offers <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.9fr)] lg:gap-5">
          <article className="group relative isolate flex min-h-[410px] flex-col overflow-hidden rounded-[26px] bg-[#063b24] text-white shadow-[0_22px_60px_-36px_rgba(4,45,27,0.72)] sm:min-h-[470px]">
            <Image
              src="/Passport%20to%20Paris%20Riverside.png"
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 66vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#031f16]/95 via-[#031f16]/75 to-[#031f16]/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#031f16]/65 via-transparent to-[#031f16]/10" />

            <div className="relative z-10 flex min-h-[410px] flex-1 flex-col p-5 sm:min-h-[470px] sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  Featured offer
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
                  {featuredOffer.category}
                </span>
              </div>

              <div className="mt-auto max-w-xl pt-12">
                <h3 className="font-heading text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.05] tracking-tight text-white">
                  {getOfferTitle(featuredOffer.title)}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                  {featuredOffer.description}
                </p>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {featuredOffer.discount && (
                      <span className="rounded-xl bg-[#fad311] px-4 py-2.5 text-lg font-extrabold leading-none text-[#063b24]">
                        {featuredOffer.discount}
                      </span>
                    )}
                    {featuredOffer.code && (
                      <div className="rounded-xl border border-white/30 bg-black/20 px-3.5 py-2 backdrop-blur-sm">
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-white/70">Use code</span>
                        <span className="font-mono text-sm font-bold tracking-[0.08em] text-white">{featuredOffer.code}</span>
                      </div>
                    )}
                    {getExpiryLabel(featuredOffer.validTill) && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
                        <CalendarDays size={14} aria-hidden="true" />
                        {getExpiryLabel(featuredOffer.validTill)}
                      </span>
                    )}
                  </div>
                  <Link
                    href={getOfferHref(featuredOffer.category)}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#fad311] px-5 text-sm font-bold text-[#063b24] shadow-lg transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Book Now <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {secondaryOffer ? <PromoCard offer={secondaryOffer} /> : <ExploreCard />}
            <ExploreCard />
          </div>
        </div>
      </Container>
    </section>
  )
}