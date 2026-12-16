'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MoveUpRight } from 'lucide-react'
import { Container } from '@/components/ui'

const filters = ['All places', 'Beach', 'Culture', 'Mountains', 'City breaks']
const places = [
  { name: 'Jaipur', type: 'Culture', label: 'Culture & heritage', image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85' },
  { name: 'Goa', type: 'Beach', label: 'Sun, sand & slow days', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85' },
  { name: 'Manali', type: 'Mountains', label: 'Mountains & adventure', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=85' },
  { name: 'Singapore', type: 'City breaks', label: 'City escapes', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=85' },
]

export function PopularDestinations() {
  const [activeFilter, setActiveFilter] = useState('All places')
  const visiblePlaces = activeFilter === 'All places' ? places : places.filter((place) => place.type === activeFilter)

  return (
    <section id="popular-destinations" aria-labelledby="destinations-title" className="bg-white py-10 sm:py-14">
      <Container>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">Places worth the journey</p>
            <h2 id="destinations-title" className="mt-2 font-heading text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-tight tracking-tight text-[var(--color-text-primary)] [font-family:Georgia,'Times_New_Roman',serif]">
              Places you’ll talk about for years
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">From quiet coastlines to electric cities.</p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex max-w-full gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter destinations">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className={`min-h-10 shrink-0 rounded-full border px-4 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)] ${
                    activeFilter === filter
                      ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white'
                      : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--green-2)] hover:text-[var(--green-dark)]'
                  }`}
                >
                  {filter}
                </button>
              ))}
          </div>
            <p aria-live="polite" className="shrink-0 text-xs text-[var(--color-text-muted)]">
              {visiblePlaces.length} {visiblePlaces.length === 1 ? 'destination' : 'destinations'}
            </p>
          </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePlaces.map((place) => (
              <Link
                key={place.name}
                href="/packages"
                  aria-label={`Explore ${place.name} stays and experiences`}
                  className="group relative isolate flex min-h-[300px] min-w-0 overflow-hidden rounded-[24px] text-white shadow-[0_16px_38px_-28px_rgba(4,45,27,0.7)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(4,45,27,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green-2)] sm:min-h-[340px]"
              >
                  <Image src={place.image} alt="" fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#031f16]/90 via-[#031f16]/10 to-black/15" />
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-sm transition group-hover:bg-white group-hover:text-[var(--green-dark)]">
                    <MoveUpRight size={17} aria-hidden="true" />
                  </span>
                  <span className="mt-auto w-full p-5 sm:p-6">
                    <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-[10px]">{place.label}</span>
                    <span className="mt-3 block font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{place.name}</span>
                    <span className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-white/90">Explore stays &amp; experiences <ArrowRight size={14} aria-hidden="true" /></span>
                </span>
              </Link>
            ))}
          </div>
      </Container>
    </section>
  )
}