'use client'

import React, { Suspense, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Info, SlidersHorizontal } from 'lucide-react'
import { Container } from '@/components/ui'
import { TrainSearchForm } from '@/components/search/TrainSearchForm'
import { searchTrains } from '@/services/trainService'
import { useTrainFilters } from '@/hooks/useTrainFilters'
import { PAGE_HERO_IMAGES } from '@/constants/pageHeroImages'
import { FlightDateStrip } from '@/components/flights/FlightDateStrip'
import { parseISODate, toISODate } from '@/components/flights/flightFormat'
import { TrainFilters, TrainMobileFilters } from '@/components/trains/TrainFilters'
import { TrainResultsHeader } from '@/components/trains/TrainResultsHeader'
import { TrainResultCard } from '@/components/trains/TrainResultCard'
import { TrainResultSkeleton } from '@/components/trains/TrainResultSkeleton'
import { TrainEmptyState } from '@/components/trains/TrainEmptyState'
import { TrainView, toTrainView } from '@/components/trains/trainDisplay'

const DAY = 86_400_000

/** Compact green band with the search form. Results start right below it. */
function SearchBand({ children }: { children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--green-dark)] pb-6 pt-[calc(var(--site-header-height)+20px)] sm:pt-[calc(var(--site-header-height)+28px)]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('${PAGE_HERO_IMAGES.train}')` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031f18] via-[#063b24]/90 to-[#063b24]/70" />
      </div>
      <Container>{children}</Container>
    </section>
  )
}

function TrainResultsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const searchQuery = searchParams.toString()
  const from = searchParams.get('from') || ''
  const to = searchParams.get('to') || ''
  const journeyDate = searchParams.get('journeyDate') || ''
  const travelClass = searchParams.get('travelClass') || ''

  const [trains, setTrains] = useState<TrainView[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  useEffect(() => {
    let active = true
    setIsLoading(true)
    setError(null)
    searchTrains({
      from: from || undefined,
      to: to || undefined,
      date: journeyDate || undefined,
      trainClass: travelClass || undefined,
    })
      .then((result) => {
        if (active) setTrains(result.trains.map(toTrainView))
      })
      .catch((requestError) => {
        if (!active) return
        setTrains([])
        setError(requestError instanceof Error ? requestError.message : 'Train catalog is unavailable.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [from, to, journeyDate, travelClass, retryCount])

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
    acClassCodes,
  } = useTrainFilters(trains)

  const goToDate = (iso: string) => {
    const params = new URLSearchParams(searchQuery)
    params.set('journeyDate', iso)
    router.push(`/trains?${params.toString()}`)
  }
  const shiftDate = (days: number) => {
    if (!journeyDate) return undefined
    const next = toISODate(new Date(parseISODate(journeyDate).getTime() + days * DAY))
    return () => goToDate(next)
  }

  const hasRoute = Boolean(from && to)
  const title = hasRoute ? `Trains from ${from} to ${to}` : 'Book train tickets'
  const subtitle = journeyDate
    ? parseISODate(journeyDate).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : 'Browse catalog routes and schedules.'

  const tagsFor = (t: TrainView) => {
    if (filteredCount < 2 || !highlights) return []
    const tags: string[] = []
    if (highlights.cheapest && t.id === highlights.cheapest.id) tags.push('Cheapest')
    if (highlights.fastest && t.id === highlights.fastest.id && t.id !== highlights.cheapest?.id) tags.push('Fastest')
    return tags
  }

  const searchKey = useMemo(() => [from, to, journeyDate, travelClass].join('|'), [from, to, journeyDate, travelClass])
  const filterProps = { trains, filters, updateFilter, resetFilters, activeFilterCount, priceBounds }
  const showResults = !isLoading && !error && totalResults > 0

  return (
    <div className="bg-[var(--color-background)] pb-24 lg:pb-16">
      <SearchBand>
        <div className="rounded-[var(--radius-xl)] border border-white/10 bg-white p-4 shadow-lg sm:p-5">
          <TrainSearchForm key={searchKey} variant="bar" defaults={{ from, to, journeyDate, travelClass: travelClass || 'all' }} />
        </div>
      </SearchBand>

      <Container className="pt-5">
        {journeyDate && (
          <div className="mb-5">
            <FlightDateStrip
              selectedDate={journeyDate}
              selectedFare={showResults && highlights?.cheapest ? { amount: highlights.cheapest.fare, currency: 'INR' } : null}
              onSelect={goToDate}
            />
          </div>
        )}

        <p className="mb-5 flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-3 text-sm text-[var(--color-text-secondary)]">
          <Info size={16} className="mt-0.5 shrink-0 text-[var(--green-2)]" aria-hidden="true" />
          Catalog schedules are for discovery only. No railway ticket or PNR is created until an authorized rail provider confirms the booking.
        </p>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
          {showResults && (
            <aside className="hidden w-[300px] shrink-0 lg:sticky lg:top-[calc(var(--site-header-height)+12px)] lg:block lg:max-h-[calc(100vh-var(--site-header-height)-24px)] lg:overflow-y-auto">
              <TrainFilters {...filterProps} />
            </aside>
          )}

          <div className="min-w-0 flex-1">
            {showResults ? (
              <>
                <TrainResultsHeader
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
                  acClassCodes={acClassCodes}
                />
                {filteredCount > 0 ? (
                  <div className="flex flex-col gap-5">
                    {results.map((train) => (
                      <TrainResultCard key={train.id} train={train} tags={tagsFor(train)} journeyDate={journeyDate || undefined} />
                    ))}
                  </div>
                ) : (
                  <TrainEmptyState kind="filtered" onResetFilters={resetFilters} />
                )}
              </>
            ) : (
              <>
                <div className="mb-5">
                  <h1 className="text-xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-2xl">{title}</h1>
                  <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]" aria-live="polite">
                    {isLoading ? 'Searching trains…' : subtitle}
                  </p>
                </div>
                {isLoading ? (
                  <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading trains">
                    <TrainResultSkeleton />
                    <TrainResultSkeleton />
                    <TrainResultSkeleton />
                  </div>
                ) : error ? (
                  <TrainEmptyState kind="error" message={error} onRetry={() => setRetryCount((c) => c + 1)} />
                ) : (
                  <TrainEmptyState
                    kind="none"
                    route={hasRoute ? `${from} to ${to}` : undefined}
                    onPrevDay={shiftDate(-1)}
                    onNextDay={shiftDate(1)}
                  />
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

      <TrainMobileFilters isOpen={isMobileFiltersOpen} onClose={() => setIsMobileFiltersOpen(false)} resultCount={filteredCount} {...filterProps} />
    </div>
  )
}

export default function TrainsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[var(--color-background)] pb-20" aria-busy="true">
          {/* Keep the band while loading so the transparent header stays readable */}
          <SearchBand />
          <Container className="pt-6">
            <div className="flex flex-col gap-5">
              <TrainResultSkeleton />
              <TrainResultSkeleton />
            </div>
          </Container>
        </div>
      }
    >
      <TrainResultsContent />
    </Suspense>
  )
}