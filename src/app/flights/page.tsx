'use client'

import React, { useState, useEffect, useMemo, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SlidersHorizontal, X } from 'lucide-react'
import { Container } from '@/components/ui'

import { parseFlightSearchParams } from '@/lib/searchParams'
import { MOCK_FLIGHTS } from '@/data/flights'
import { searchFlights } from '@/services/flightService'
import { isApiConfigured } from '@/lib/apiClient'
import { useFlightFilters } from '@/hooks/useFlightFilters'
import { PAGE_HERO_IMAGES } from '@/constants/pageHeroImages'
import { cn } from '@/lib/utils'

import { FlightSearchForm } from '@/components/search/FlightSearchForm'
import { FlightFilters } from '@/components/flights/FlightFilters'
import { FlightResultsHeader } from '@/components/flights/FlightResultsHeader'
import { FlightResultCard } from '@/components/flights/FlightResultCard'
import { FlightResultSkeleton } from '@/components/flights/FlightResultSkeleton'
import { FlightDateStrip } from '@/components/flights/FlightDateStrip'
import { FlightEmptyState } from '@/components/flights/FlightEmptyState'
import { parseISODate, toISODate } from '@/components/flights/flightFormat'

const DAY = 86_400_000

function FlightResultsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const parsedParams = parseFlightSearchParams(searchParams)

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [flights, setFlights] = useState(MOCK_FLIGHTS)

  const {
    filters,
    updateFilter,
    resetFilters,
    sortOption,
    setSortOption,
    results,
    totalResults,
    filteredCount,
    priceBounds,
    activeFilterCount,
    highlights,
  } = useFlightFilters(flights)

  useEffect(() => {
    let active = true
    setIsLoading(true)
    if (!isApiConfigured) {
      const timer = setTimeout(() => active && setIsLoading(false), 800)
      return () => { active = false; clearTimeout(timer) }
    }
    searchFlights({
      from: parsedParams.from,
      to: parsedParams.to,
      departureDate: parsedParams.departureDate,
      returnDate: parsedParams.returnDate,
      class: parsedParams.travelClass,
    }).then((result) => {
      if (active) setFlights(result.flights)
    }).catch(() => {
      if (active) setFlights([])
    }).finally(() => {
      if (active) setIsLoading(false)
    })
    return () => { active = false }
  }, [parsedParams.from, parsedParams.to, parsedParams.departureDate, parsedParams.returnDate, parsedParams.travelClass])

  // Close the mobile filter drawer with Escape.
  useEffect(() => {
    if (!isMobileFiltersOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMobileFiltersOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isMobileFiltersOpen])

  const cheapestId = highlights?.cheapest.id
  const fastestId = highlights?.fastest.id
  const tagsFor = (id: string) => {
    if (filteredCount < 2) return []
    const tags: string[] = []
    if (id === cheapestId) tags.push('Cheapest')
    if (id === fastestId && id !== cheapestId) tags.push('Fastest')
    return tags
  }

  /** Re-run the same search on another departure date (keeps the return date valid). */
  const goToDate = (iso: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('departureDate', iso)
    if (parsedParams.returnDate && parsedParams.returnDate < iso) params.set('returnDate', iso)
    router.push(`/flights?${params.toString()}`)
  }
  const shiftDate = (days: number) => {
    if (!parsedParams.departureDate) return undefined
    const next = toISODate(new Date(parseISODate(parsedParams.departureDate).getTime() + days * DAY))
    return () => goToDate(next)
  }

  const hasRoute = parsedParams.from && parsedParams.to
  const title = hasRoute ? `Flights from ${parsedParams.from} to ${parsedParams.to}` : 'Find your flight'
  const subtitle = parsedParams.departureDate
    ? parseISODate(parsedParams.departureDate).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) +
      (parsedParams.returnDate ? ` · Returning ${parseISODate(parsedParams.returnDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : '')
    : 'Compare fares across airlines and book in minutes.'

  const searchKey = useMemo(
    () => [parsedParams.from, parsedParams.to, parsedParams.departureDate, parsedParams.returnDate].join('|'),
    [parsedParams.from, parsedParams.to, parsedParams.departureDate, parsedParams.returnDate]
  )

  const filtersProps = { flights, filters, updateFilter, resetFilters, priceBounds, activeFilterCount }

  return (
    <div className="bg-[var(--color-background)] pb-24 lg:pb-16">
      {/* Compact search band: the form is pre-filled, results start right below it */}
      <section className="relative isolate overflow-hidden bg-[var(--green-dark)] pb-6 pt-[calc(var(--site-header-height)+20px)] sm:pt-[calc(var(--site-header-height)+28px)]">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('${PAGE_HERO_IMAGES.flight}')` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031f18] via-[#063b24]/90 to-[#063b24]/70" />
        </div>
        <Container>
          <div className="rounded-[var(--radius-xl)] border border-white/10 bg-white p-4 shadow-lg sm:p-5">
            <FlightSearchForm
              key={searchKey}
              variant="bar"
              initialValues={{
                from: parsedParams.from,
                to: parsedParams.to,
                departureDate: parsedParams.departureDate,
                returnDate: parsedParams.returnDate,
              }}
            />
          </div>
        </Container>
      </section>

      <Container className="pt-5">
        {parsedParams.departureDate && (
          <div className="mb-5">
            <FlightDateStrip
              selectedDate={parsedParams.departureDate}
              selectedFare={highlights && !isLoading ? { amount: highlights.cheapest.price, currency: highlights.cheapest.currency } : null}
              onSelect={goToDate}
            />
          </div>
        )}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
          <aside className="hidden w-[300px] shrink-0 lg:sticky lg:top-[calc(var(--site-header-height)+12px)] lg:block lg:max-h-[calc(100vh-var(--site-header-height)-24px)] lg:overflow-y-auto">
            <FlightFilters {...filtersProps} />
          </aside>

          <div className="min-w-0 flex-1">
            {!isLoading && totalResults > 0 && (
              <FlightResultsHeader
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
            )}
            {(isLoading || totalResults === 0) && (
              <div className="mb-5">
                <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-2xl">{title}</h1>
                <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]" aria-live="polite">
                  {isLoading ? 'Searching airlines for the best fares…' : subtitle}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-5">
              {isLoading ? (
                <>
                  <FlightResultSkeleton />
                  <FlightResultSkeleton />
                  <FlightResultSkeleton />
                </>
              ) : filteredCount > 0 ? (
                results.map((flight) => <FlightResultCard key={flight.id} flight={flight} tags={tagsFor(flight.id)} />)
              ) : (
                <FlightEmptyState
                  filtered={totalResults > 0}
                  route={hasRoute ? `${parsedParams.from} to ${parsedParams.to}` : undefined}
                  onResetFilters={resetFilters}
                  onPrevDay={shiftDate(-1)}
                  onNextDay={shiftDate(1)}
                />
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Mobile: sticky filter bar + drawer */}
      {!isLoading && totalResults > 0 && (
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

      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" aria-label="Close filters" className="absolute inset-0 bg-[rgba(16,35,26,0.5)] backdrop-blur-sm" onClick={() => setIsMobileFiltersOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-[var(--radius-2xl)] bg-[var(--color-background)] shadow-2xl">
            <div className="flex items-center justify-between px-5 pb-2 pt-4">
              <span className="text-base font-extrabold text-[var(--color-text-primary)]">Filters</span>
              <button type="button" onClick={() => setIsMobileFiltersOpen(false)} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white">
                <X size={18} />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
              <FlightFilters {...filtersProps} />
            </div>
            <div className="flex gap-3 border-t border-[var(--color-border)] bg-white p-3">
              <button
                type="button"
                onClick={resetFilters}
                disabled={activeFilterCount === 0}
                className={cn('h-11 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] px-5 text-sm font-bold', activeFilterCount === 0 && 'opacity-40')}
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="h-11 flex-1 rounded-[var(--radius-md)] bg-[var(--yellow)] text-sm font-bold text-[var(--green-dark)]"
              >
                Show {filteredCount} {filteredCount === 1 ? 'flight' : 'flights'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function FlightsPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading search results…</div>}>
      <FlightResultsContent />
    </Suspense>
  )
}