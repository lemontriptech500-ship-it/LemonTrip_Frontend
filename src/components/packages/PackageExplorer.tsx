'use client'

import { useState } from 'react'
import { ListingSearchHeader } from '@/components/common/ListingSearchHeader'
import { Container } from '@/components/ui'
import Link from 'next/link'
import { ArrowRight, Compass, Globe2, Search, X } from 'lucide-react'
import { PackageCard } from './PackageCard'
import type { HolidayPackage } from '@/data/packages'

const focusStyle = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--green-2)]'
const categories = [{ id: 'all', label: 'All holidays' }, { id: 'national', label: 'Explore India' }, { id: 'international', label: 'Around the world' }]

export function PackageExplorer({ packages }: { packages: HolidayPackage[] }) {
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('recommended')
  const query = search.trim().toLowerCase()
  const visiblePackages = packages.filter(pkg => (category === 'all' || pkg.category === category) && (!query || `${pkg.destination} ${pkg.description} ${pkg.highlights.join(' ')}`.toLowerCase().includes(query)))
  const amount = (pkg: HolidayPackage) => Number(pkg.startingPrice.match(/[\d,]+/)?.[0].replace(/,/g, '')) || 0
  if (sort === 'price-low') visiblePackages.sort((a, b) => amount(a) - amount(b))
  if (sort === 'duration') visiblePackages.sort((a, b) => (parseInt(a.duration) || 0) - (parseInt(b.duration) || 0))

  return (
    <>
      <ListingSearchHeader>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight text-black sm:text-3xl">Holiday packages</h1>
            <p className="mt-1 text-sm text-neutral-600">Browse trips in India and abroad by destination or experience.</p>
          </div>
          <div role="search" className="relative w-full md:w-80 md:shrink-0">
            <label htmlFor="package-search" className="sr-only">Search holiday packages</label>
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input id="package-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search destinations or experiences" className="min-h-10 w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2 pl-10 pr-10 text-sm text-black outline-none placeholder:text-neutral-600 focus:border-[var(--green-2)] focus:ring-2 focus:ring-[var(--color-accent-soft)] [&::-webkit-search-cancel-button]:appearance-none" />
            {search && <button type="button" aria-label="Clear destination search" onClick={() => setSearch('')} className={`absolute right-1 top-1/2 -translate-y-1/2 rounded-lg p-2 text-neutral-600 hover:bg-neutral-200 ${focusStyle}`}><X size={16} aria-hidden="true" /></button>}
          </div>
        </div>
        <div role="group" aria-label="Filter holiday packages" className="mt-3 flex flex-wrap gap-2 border-t border-neutral-200 pt-3">
          {categories.map((item) => {
            const count = packages.filter((pkg) => item.id === 'all' || pkg.category === item.id).length
            return (
              <button key={item.id} type="button" aria-pressed={category === item.id} onClick={() => setCategory(item.id)} className={`flex min-h-9 items-center gap-2 rounded-xl border px-3 text-sm text-black transition-colors ${focusStyle} ${category === item.id ? 'border-neutral-300 bg-neutral-100 font-bold' : 'border-neutral-200 bg-neutral-50 font-medium hover:bg-neutral-100'}`}>
                {item.label}
                <span className="grid size-5 place-items-center rounded-full bg-neutral-200 text-xs tabular-nums text-neutral-700">{count}</span>
              </button>
            )
          })}
        </div>
      </ListingSearchHeader>
      <Container className="pt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm text-neutral-600">{visiblePackages.length} {visiblePackages.length === 1 ? 'holiday' : 'holidays'} found</p>
          <label className="flex items-center gap-2 text-sm text-neutral-600">
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)} className={`rounded-lg border border-neutral-200 bg-white px-2.5 py-2 text-sm font-semibold text-black ${focusStyle}`}>
              <option value="recommended">Best match</option>
              <option value="price-low">Cheapest</option>
              <option value="duration">Shortest trips</option>
            </select>
          </label>
        </div>

        {visiblePackages.length ? <div className="grid items-stretch gap-4">{visiblePackages.map(pkg => <article key={pkg.id}><PackageCard pkg={pkg} /></article>)}</div> : <div className="rounded-3xl border border-dashed border-[var(--color-border-strong)] bg-white px-6 py-16 text-center"><Compass size={36} aria-hidden="true" className="mx-auto text-[var(--green-2)]" /><h3 className="mt-4 font-heading text-3xl font-semibold text-[var(--green-dark)]">{packages.length ? 'Let’s try another destination' : 'New journeys are on the way'}</h3><p className="mt-2 text-sm text-[var(--color-text-secondary)]">{packages.length ? 'Search a different place or browse all our holiday packages.' : 'Check back soon or speak with our team about your travel plans.'}</p>{packages.length > 0 && <button type="button" onClick={() => { setCategory('all'); setSearch('') }} className={`mt-5 rounded-full bg-[var(--green-dark)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--green-2)] ${focusStyle}`}>Show all holidays</button>}</div>}
      <section aria-labelledby="package-help-heading" className="relative mt-12 overflow-hidden rounded-3xl bg-[var(--green-dark)] p-7 sm:mt-16 sm:p-10">
        <Globe2 size={190} strokeWidth={0.7} aria-hidden="true" className="pointer-events-none absolute -right-8 -top-7 text-white/10" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--yellow)]">Your journey, your way</p><h2 id="package-help-heading" className="mt-2 font-heading text-3xl font-semibold text-white sm:text-4xl">A little help planning something special?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/80">Tell us where you want to go and what you love. Our team can help you explore your options.</p></div><Link href="/contact" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[var(--yellow)] px-6 py-3.5 text-sm font-bold text-[var(--green-dark)] hover:bg-[var(--yellow-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Let’s plan a trip <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </section>
      </Container>
    </>
  )
}
