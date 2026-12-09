'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CalendarDays, Check, Copy, Ticket } from 'lucide-react'
import type { Offer } from '@/data/offers'

const focusStyle = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green-2)]'

function OfferCard({ offer }: { offer: Offer }) {
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState('')
  const [imageFailed, setImageFailed] = useState(false)

  async function copyCode() {
    if (!offer.code) return
    try {
      await navigator.clipboard.writeText(offer.code)
      setCopied(true)
      setMessage('Promo code copied.')
    } catch {
      setMessage('Copy unavailable. Select the promo code to copy it manually.')
    }
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden offer-surface transition-shadow hover:shadow-lg">
      <Link href={`/offers/${offer.id}`} aria-label={`View ${offer.title}`} className={`relative block mx-3 mt-3 h-36 shrink-0 rounded-xl overflow-hidden bg-[var(--color-secondary-soft)] ${focusStyle}`}>
        <div className={`absolute inset-0 flex items-center justify-center ${offer.imageColor}`}><Ticket size={64} strokeWidth={1} aria-hidden="true" className="text-[var(--green-2)]" /></div>
        {offer.imageUrl && !imageFailed && (
          // Offer artwork is supplied by the content catalog.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={offer.imageUrl} alt="" loading="lazy" onError={() => setImageFailed(true)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[var(--green-dark)]">{offer.category}</span>
        {offer.discount && <span className="absolute right-4 top-4 rounded-xl bg-[var(--green-dark)] px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm">{offer.discount}</span>}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-lg font-bold leading-tight text-black"><Link href={`/offers/${offer.id}`} className={`hover:text-[var(--green-2)] ${focusStyle}`}>{offer.title}</Link></h3>
        <p className="mt-1.5 text-sm leading-5 text-neutral-600">{offer.description}</p>
        <div className="mt-auto pt-3">
          {offer.code && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-background-soft)] p-3">
              <div><span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">Promo code</span><span className="select-all font-mono text-sm font-bold tracking-wide text-[var(--green-dark)]">{offer.code}</span></div>
              <button type="button" onClick={copyCode} aria-label={`Copy code ${offer.code}`} className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-xs font-semibold text-[var(--green-dark)] hover:bg-[var(--yellow-soft)] ${focusStyle}`}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy'}</button>
            </div>
          )}
          <p role="status" className={copied || !message ? 'sr-only' : 'mt-2 text-xs text-[var(--color-text-secondary)]'}>{message}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--color-border-light)] pt-2">
            {offer.validTill && <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]"><CalendarDays size={14} aria-hidden="true" />Until {new Date(`${offer.validTill}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })}</span>}
            <Link href={`/offers/${offer.id}`} className={`inline-flex items-center gap-2 text-sm font-semibold text-[var(--green-dark)] hover:text-[var(--green-2)] ${focusStyle}`}>View offer <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export function OffersGallery({ offers }: { offers: Offer[] }) {
  const [category, setCategory] = useState<string | null>(null)
  const categoryCounts = new Map<string, number>()
  for (const offer of offers) {
    categoryCounts.set(offer.category, (categoryCounts.get(offer.category) ?? 0) + 1)
  }
  const filters = [
    { label: 'All offers', value: null, count: offers.length },
    ...Array.from(categoryCounts, ([value, count]) => ({ label: value, value, count })),
  ]
  const visibleOffers = category === null ? offers : offers.filter((offer) => offer.category === category)

  return (
    <div className="grid items-start gap-4 md:grid-cols-[12rem_minmax(0,1fr)] lg:gap-6">
      {offers.length > 0 && (
        <aside className="offer-surface p-3 md:p-4" aria-labelledby="offer-filters">
          <h2 id="offer-filters" className="mb-2 text-sm font-bold text-black">Categories</h2>
          <div role="group" aria-labelledby="offer-filters" className="flex flex-wrap gap-1.5 md:flex-col">
            {filters.map(({ label, value, count }) => (
              <button
                key={value ?? '__all__'}
                type="button"
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
                className={`flex min-h-10 items-center justify-between gap-2 rounded-xl border px-3 text-left text-sm text-black transition-colors ${focusStyle} ${category === value ? 'border-neutral-300 bg-neutral-100 font-bold' : 'border-neutral-200 bg-neutral-50 font-medium hover:bg-neutral-100'}`}
              >
                {label}
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-neutral-200 text-xs tabular-nums text-neutral-700">{count}</span>
              </button>
            ))}
          </div>
        </aside>
      )}
      <section aria-label="Available offers" className={offers.length ? 'min-w-0' : 'md:col-span-2'}>
        <p role="status" className="mb-3 text-sm text-neutral-600">
          {visibleOffers.length} {visibleOffers.length === 1 ? 'offer' : 'offers'}{category ? ` in ${category}` : ' available'}
        </p>
        {visibleOffers.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {visibleOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}
          </div>
        ) : (
          <div className="offer-surface px-6 py-10 text-center">
            <Ticket size={30} aria-hidden="true" className="mx-auto text-[var(--green-2)]" />
            <h2 className="mt-3 text-xl font-bold text-black">More offers are on the way</h2>
            <p className="mt-2 text-sm text-neutral-600">Check back soon for new ways to save on your next trip.</p>
            <Link href="/packages" className="offer-action mt-2">Explore holidays <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        )}
      </section>
    </div>
  )
}
