import { useMemo, useState } from 'react'
import { TimeBucket, TrainView, timeBucket, isACClass } from '@/components/trains/trainDisplay'

export type TrainSortOption = 'recommended' | 'price_asc' | 'duration_asc' | 'departure_asc' | 'departure_desc'

export interface TrainFiltersState {
  classes: string[]
  departureTime: TimeBucket[]
  arrivalTime: TimeBucket[]
  types: string[]
  /** maxPrice === NO_PRICE_CAP means no price filter */
  maxPrice: number
}

export const NO_PRICE_CAP = Number.MAX_SAFE_INTEGER

const emptyFilters = (): TrainFiltersState => ({ classes: [], departureTime: [], arrivalTime: [], types: [], maxPrice: NO_PRICE_CAP })

export function useTrainFilters(trains: TrainView[]) {
  const [filters, setFilters] = useState<TrainFiltersState>(emptyFilters)
  const [sortOption, setSortOption] = useState<TrainSortOption>('recommended')

  const priceBounds = useMemo(() => {
    const prices = trains.map((t) => t.fare).filter((p) => p > 0)
    if (prices.length === 0) return { min: 0, max: 0 }
    return { min: Math.floor(Math.min(...prices) / 100) * 100, max: Math.ceil(Math.max(...prices) / 100) * 100 }
  }, [trains])

  const filtered = useMemo(
    () =>
      trains.filter((t) => {
        if (filters.classes.length > 0 && !filters.classes.some((c) => t.classes.includes(c))) return false
        if (filters.departureTime.length > 0 && !filters.departureTime.includes(timeBucket(t.departure))) return false
        if (filters.arrivalTime.length > 0 && !filters.arrivalTime.includes(timeBucket(t.arrival))) return false
        if (filters.types.length > 0 && !filters.types.includes(t.type)) return false
        if (t.fare > 0 && t.fare > filters.maxPrice) return false
        return true
      }),
    [trains, filters]
  )

  const results = useMemo(() => {
    const list = [...filtered]
    switch (sortOption) {
      case 'price_asc':
        return list.sort((a, b) => (a.fare || Infinity) - (b.fare || Infinity))
      case 'duration_asc':
        return list.sort((a, b) => (a.durationMinutes || Infinity) - (b.durationMinutes || Infinity))
      case 'departure_asc':
        return list.sort((a, b) => a.departureMinutes - b.departureMinutes)
      case 'departure_desc':
        return list.sort((a, b) => b.departureMinutes - a.departureMinutes)
      default:
        return list
    }
  }, [filtered, sortOption])

  const highlights = useMemo(() => {
    if (filtered.length === 0) return null
    const priced = filtered.filter((t) => t.fare > 0)
    const timed = filtered.filter((t) => t.durationMinutes > 0)
    return {
      cheapest: priced.length ? [...priced].sort((a, b) => a.fare - b.fare)[0] : null,
      fastest: timed.length ? [...timed].sort((a, b) => a.durationMinutes - b.durationMinutes)[0] : null,
      earliest: [...filtered].sort((a, b) => a.departureMinutes - b.departureMinutes)[0],
    }
  }, [filtered])

  const updateFilter = <K extends keyof TrainFiltersState>(key: K, value: TrainFiltersState[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))
  const resetFilters = () => setFilters(emptyFilters())

  const activeFilterCount =
    filters.classes.length + filters.departureTime.length + filters.arrivalTime.length + filters.types.length + (filters.maxPrice < priceBounds.max ? 1 : 0)

  /** Quick-filter helper: any AC class selected. */
  const acClassCodes = useMemo(
    () => Array.from(new Set(trains.flatMap((t) => t.classes))).filter(isACClass),
    [trains]
  )

  return {
    filters,
    updateFilter,
    resetFilters,
    sortOption,
    setSortOption,
    results,
    totalResults: trains.length,
    filteredCount: results.length,
    priceBounds,
    activeFilterCount,
    highlights,
    acClassCodes,
  }
}
