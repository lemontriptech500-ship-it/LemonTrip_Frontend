import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui'
import { searchPackages } from '@/services/packageService'
import { popularPackages as fallbackPackages } from '@/data/packages'
import { Clock, CheckCircle2, ArrowRight, MapPin } from 'lucide-react'

export async function PopularPackages() {
  let packages = fallbackPackages
  try {
    packages = (await searchPackages({})).packages
  } catch {
    // Keep the homepage renderable while the catalog API recovers.
  }
  return (
    <section id="popular-packages" aria-labelledby="packages-title" className="bg-[var(--color-background-soft)] py-10 sm:py-14">
      <Container>
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">Considered escapes</p>
            <h2 id="packages-title" className="font-heading text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-tight tracking-tight text-[var(--color-text-primary)] [font-family:Georgia,'Times_New_Roman',serif]">
              Popular Holiday Packages
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">
              Handpicked travel packages for your perfect getaway.
            </p>
          </div>
          <Link href="/packages" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 text-sm font-bold text-[var(--green-dark)] transition hover:border-[var(--green-2)] hover:bg-[var(--color-accent-soft)]">
            Explore Packages <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {packages.slice(0, 3).map((pkg) => (
            <article
              key={pkg.id}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white shadow-[0_12px_34px_-28px_rgba(4,45,27,0.65)] transition duration-300 hover:-translate-y-1 hover:border-[var(--green-2)]/45 hover:shadow-[0_22px_48px_-30px_rgba(4,45,27,0.55)]"
            >
              <div className={`relative h-56 w-full overflow-hidden ${pkg.imageFallbackColor}`}>
                {pkg.imageUrl && (
                  <Image
                    src={pkg.imageUrl}
                    alt={`${pkg.destination} travel package`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#031f16]/65 via-transparent to-black/20" />

                {pkg.badge && (
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#062c20]/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                    {pkg.badge}
                  </span>
                )}
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
                  <MapPin size={14} aria-hidden="true" />
                  {pkg.category === 'international' ? 'International escape' : 'India getaway'}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[var(--color-text-muted)]">
                  <Clock size={14} aria-hidden="true" className="text-[var(--green-2)]" />
                  <span>{pkg.duration}</span>
                </div>

                <h3 className="font-heading text-xl font-semibold leading-tight text-[var(--color-text-primary)]">{pkg.destination}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--color-text-secondary)]">
                  {pkg.shortDescription || pkg.description}
                </p>

                <div className="mb-5 mt-4 flex flex-wrap gap-2">
                  {pkg.highlights.slice(0, 2).map((highlight, i) => (
                    <span key={i} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[var(--color-background-soft)] px-3 text-[11px] font-medium text-[var(--color-text-secondary)]">
                      <CheckCircle2 size={13} className="shrink-0 text-[var(--color-success)]" aria-hidden="true" />
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <span className="text-xs font-medium text-[var(--color-text-muted)]">Explore the itinerary</span>
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[var(--green-dark)] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
                  >
                    View trip <ArrowRight size={14} aria-hidden="true" />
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