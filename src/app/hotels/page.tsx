'use client'

import React, { Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Info, SlidersHorizontal } from 'lucide-react'
import { Container } from '@/components/ui'
import type { Hotel } from '@/types/hotels'
import { getHotelCatalog, searchHotels } from '@/services/hotelService'
import { useHotelFilters } from '@/hooks/useHotelFilters'
import { formatStayDate, getHotelSearchFromUrl, getNightCount, isHotelSearchComplete } from '@/lib/hotelUtils'
import { PAGE_HERO_IMAGES } from '@/constants/pageHeroImages'
import { HotelSearchForm } from '@/components/search/HotelSearchForm'
import { HotelFilters, HotelMobileFilters } from '@/components/hotels/HotelFilters'
import { HotelResultsHeader } from '@/components/hotels/HotelResultsHeader'
import { HotelResultCard } from '@/components/hotels/HotelResultCard'
import { HotelResultSkeleton } from '@/components/hotels/HotelResultSkeleton'
import { HotelEmptyState } from '@/components/hotels/HotelEmptyState'

/** Compact green band with the search form. Results start right below it. */
function SearchBand({ children }: { children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--green-dark)] pb-6 pt-[calc(var(--site-header-height)+20px)] sm:pt-[calc(var(--site-header-height)+28px)]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('${PAGE_HERO_IMAGES.hotel}')` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031f18] via-[#063b24]/90 to-[#063b24]/70" />
      </div>
      <Container>{children}</Container>
    </section>
  )
}

function HotelResultsContent() {
  const searchParams = useSearchParams()
  const searchQuery = searchParams.toString()
  const search = useMemo(() => getHotelSearchFromUrl(new URLSearchParams(searchQuery)), [searchQuery])
  const nights = getNightCount(search.checkIn, search.checkOut)
  const hasLiveSearch = isHotelSearchComplete(search)

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)
  const [matchedHotels, setMatchedHotels] = useState<Hotel[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchError, setSearchError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let active = true
    setIsLoading(true)
    setSearchError('')
    const request = hasLiveSearch ? searchHotels(search) : getHotelCatalog()
    request
      .then((result) => {
        if (active) setMatchedHotels(result.hotels)
      })
      .catch((error) => {
        if (!active) return
        setMatchedHotels([])
        setSearchError(error instanceof Error ? error.message : 'Unable to load hotels. Please try again.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [search, hasLiveSearch, retryCount])

  const {
    filters,
    updateFilter,
    resetFilters,
    hasActiveFilters,
    activeFilterCount,
    priceBounds,
    highlights,
    sortOption,
    setSortOption,
    results,
    totalResults,
    filteredCount,
  } = useHotelFilters(matchedHotels)

  const scrollToSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    document.getElementById('hotel-destination')?.focus({ preventScroll: true })
  }

  const filterProps = { hotels: matchedHotels, filters, updateFilter, resetFilters, hasActiveFilters, activeFilterCount, priceBounds }

  const title = search.destination ? `Hotels in ${search.destination}` : 'Find your stay'
  const guestCount = search.adults + search.children
  const subtitle = hasLiveSearch
    ? [
        `${formatStayDate(search.checkIn)} – ${formatStayDate(search.checkOut)}`,
        `${nights} ${nights === 1 ? 'night' : 'nights'}`,
        `${search.rooms} ${search.rooms === 1 ? 'room' : 'rooms'}, ${guestCount} ${guestCount === 1 ? 'guest' : 'guests'}`,
      ].join(' · ')
    : 'Compare stays and book the right room in minutes.'

  const tagsFor = (hotel: Hotel) => {
    if (filteredCount < 2 || !highlights) return []
    const tags: string[] = []
    if (hotel.id === highlights.cheapest.id) tags.push('Lowest price')
    if (hotel.id === highlights.topRated.id && hotel.id !== highlights.cheapest.id) tags.push('Top rated')
    return tags
  }

  const showResults = !isLoading && !searchError && totalResults > 0

  return (
    <div className="bg-[var(--color-background)] pb-24 lg:pb-16">
      <SearchBand>
        <div id="hotel-search-form" className="rounded-[var(--radius-xl)] border border-white/10 bg-white p-4 shadow-lg sm:p-5">
          <HotelSearchForm key={searchQuery} variant="bar" defaults={search} />
        </div>
      </SearchBand>

      <Container className="pt-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
          {showResults && (
            <aside className="hidden w-[300px] shrink-0 lg:sticky lg:top-[calc(var(--site-header-height)+12px)] lg:block lg:max-h-[calc(100vh-var(--site-header-height)-24px)] lg:overflow-y-auto">
              <HotelFilters {...filterProps} />
            </aside>
          )}

          <div className="min-w-0 flex-1">
            {showResults ? (
              <>
                {!hasLiveSearch && (
                  <p className="mb-4 flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-3 text-sm text-[var(--color-text-secondary)]">
                    <Info size={16} className="mt-0.5 shrink-0 text-[var(--green-2)]" aria-hidden="true" />
                    Showing featured stays. Add a destination and dates above to see live availability and rates.
                  </p>
                )}
                <HotelResultsHeader
                  title={title}
                  subtitle={subtitle}
                  totalResults={totalResults}
                  filteredCount={filteredCount}
                  sortOption={sortOption}
                  onSortChange={setSortOption}
                  highlights={highlights}
                  filters={filters}
                  updateFilter={updateFilter}
                  resetFilters={resetFilters}
                  activeFilterCount={activeFilterCount}
                />

                {filteredCount > 0 ? (
                  <div className="flex flex-col gap-5">
                    {results.map((hotel) => (
                      <HotelResultCard key={hotel.id} hotel={hotel} nights={nights} search={search} tags={tagsFor(hotel)} />
                    ))}
                  </div>
                ) : (
                  <HotelEmptyState kind="filtered" onResetFilters={resetFilters} />
                )}
              </>
            ) : (
              <>
                <div className="mb-5">
                  <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-2xl">{title}</h1>
                  <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]" aria-live="polite">
                    {isLoading ? 'Finding the best stays for you…' : subtitle}
                  </p>
                </div>
                {isLoading ? (
                  <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading hotel search results">
                    <HotelResultSkeleton />
                    <HotelResultSkeleton />
                    <HotelResultSkeleton />
                  </div>
                ) : searchError ? (
                  <HotelEmptyState kind="error" message={searchError} onRetry={() => setRetryCount((c) => c + 1)} />
                ) : (
                  <HotelEmptyState kind="none" destination={search.destination} onChangeSearch={scrollToSearch} />
                )}
              </>
            )}
          </div>
        </div>
      </Container>

      {showResults && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/95 p-3 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileFiltersOpen(true)}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--green-dark)] text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--yellow)] focus-visible:ring-offset-2"
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            Filters
            {activeFilterCount > 0 && <span className="rounded-full bg-[var(--yellow)] px-2 py-0.5 text-[11px] text-[var(--green-dark)]">{activeFilterCount}</span>}
          </button>
        </div>
      )}

      <HotelMobileFilters isOpen={isMobileFiltersOpen} onClose={() => setIsMobileFiltersOpen(false)} resultCount={filteredCount} {...filterProps} />
    </div>
  )
}

export default function HotelsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[var(--color-background)] pb-20">
          {/* Keep the band in the fallback so the transparent header is never over a white page */}
          <SearchBand />
          <Container className="pt-6">
            <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading hotel search results">
              <HotelResultSkeleton />
              <HotelResultSkeleton />
            </div>
          </Container>
        </div>
      }
    >
      <HotelResultsContent />
    </Suspense>
  )
}