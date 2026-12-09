'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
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
    <section id="popular-destinations" aria-labelledby="destinations-title" className="bg-[#f2f2f2] py-6 sm:py-8">
      <Container>
        {/* White card on grey page background (MakeMyTrip-style) */}
        <div className="rounded-[20px] bg-white p-4 shadow-[0_12px_32px_-18px_rgba(4,45,27,0.25)] ring-1 ring-black/5 sm:p-6 lg:p-8">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">Where to next?</p>
            <h2 id="destinations-title" className="mt-2 font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">
              Places you’ll talk about for years
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">From quiet coastlines to electric cities.</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter destinations">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2 ${
                  activeFilter === filter
                    ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white'
                    : 'border-[var(--color-border-strong)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--green-2)] hover:text-[var(--green-dark)]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePlaces.map((place) => (
              <Link
                key={place.name}
                href="/packages"
                className="group relative isolate flex min-h-[260px] min-w-0 overflow-hidden rounded-2xl text-white sm:min-h-[320px]"
              >
                <Image src={place.image} alt={`${place.name} destination`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="absolute inset-0 -z-20 object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="mt-auto p-4 sm:p-5">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--yellow)] sm:text-[10px]">{place.label}</span>
                  <span className="mt-2 block font-heading text-2xl font-semibold sm:text-3xl">{place.name}</span>
                  <span className="mt-2 inline-flex items-center gap-2 text-[11px] text-white/90 sm:text-xs">Explore stays &amp; experiences <ArrowRight size={14} aria-hidden="true" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}