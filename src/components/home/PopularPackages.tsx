import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui'
import { searchPackages } from '@/services/packageService'
import { popularPackages as fallbackPackages } from '@/data/packages'
import { Clock, CheckCircle2, ArrowRight } from 'lucide-react'

/**
 * PopularPackages
 * ------------------------------------------------------------
 * Restyled to match the reference index.html "Featured
 * Experiences" package cards, which put the price and the CTA
 * side-by-side in a footer row rather than floating the price
 * over the photo and running a full-width outline button below:
 *
 *  - Removed the small price chip floating over the image.
 *  - Added an optional badge pill, top-left over the image
 *    (e.g. "Best Seller" / "Popular" / "Luxury") — only renders
 *    if `pkg.badge` exists in your data, so this is a no-op until
 *    you add that field; nothing breaks if it's absent.
 *  - Price moved to a "Starting from / ₹X" block in the footer,
 *    next to a solid (not outline) brand-yellow "View Details"
 *    button — this is the single biggest visual match to the
 *    reference's package cards.
 *  - Card corners/shadow bumped to rounded-2xl + --shadow-lg,
 *    consistent with FeaturedOffers and TrendingDestinations.
 *  - Duration + highlights checklist kept as-is — that's useful
 *    detail the reference doesn't have, no reason to drop it.
 */

export async function PopularPackages() {
  let packages = fallbackPackages
  try {
    packages = (await searchPackages({})).packages
  } catch {
    // Keep the homepage renderable while the catalog API recovers.
  }
  return (
    <section id="popular-packages" aria-labelledby="packages-title" className="bg-[#f2f2f2] pb-6 sm:pb-8">
      <Container>
        {/* White card on grey page background (MakeMyTrip-style) */}
        <div className="rounded-[20px] bg-white p-4 shadow-[0_12px_32px_-18px_rgba(4,45,27,0.25)] ring-1 ring-black/5 sm:p-6 lg:p-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <h2 id="packages-title" className="font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">
              Popular Holiday Packages
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">
              Handpicked travel packages for your perfect getaway.
            </p>
          </div>
          <Link href="/packages" className="mb-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--green-dark)] sm:text-sm">
            Explore Packages <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3 lg:gap-5">
          {packages.slice(0, 3).map((pkg) => (
            <article
              key={pkg.id}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_8px_24px_-18px_rgba(4,45,27,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-24px_rgba(4,45,27,0.55)]"
            >
              <div className={`relative h-44 w-full ${pkg.imageFallbackColor}`}>
                {pkg.imageUrl && (
                  <Image
                    src={pkg.imageUrl}
                    alt={`${pkg.destination} travel package`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,59,36,0.40)] via-transparent to-[rgba(0,0,0,0.30)]" />

                {pkg.badge && (
                  <span className="absolute left-3 top-3 text-xs font-extrabold uppercase tracking-wider text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="mb-1.5 flex items-center gap-2 text-[var(--color-text-secondary)]">
                  <Clock size={14} />
                  <span className="text-xs font-medium">{pkg.duration}</span>
                </div>

                <h3 className="text-h3 mb-1">{pkg.destination}</h3>
                <p className="text-body-sm mb-1 line-clamp-2 leading-5 text-[var(--color-text-secondary)]">
                  {pkg.shortDescription || pkg.description}
                </p>
                <Link href={`/packages/${pkg.id}`} className="mb-3 inline-flex w-fit items-center gap-1 text-xs font-bold text-[var(--green-2)] transition hover:gap-2 hover:text-[var(--green-dark)] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green-2)]">
                  Read more <ArrowRight size={14} aria-hidden="true" />
                </Link>

                <div className="mb-4 space-y-1.5">
                  {pkg.highlights.slice(0, 2).map((highlight, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[var(--color-text-primary)]">
                      <CheckCircle2 size={14} className="text-[var(--color-success)] shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA footer row, matching the reference's
                    package card layout */}
                <div className="mt-auto flex items-center justify-end gap-3 border-t border-[var(--color-border)] pt-3">
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-1 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2"
                  >
                    View Details <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        </div>
      </Container>
    </section>
  )
}