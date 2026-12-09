import { useMemo, useState } from 'react'
import type { Hotel, HotelFiltersState, HotelSortOption } from '@/types/hotels'
import { getHotelStartingPrice } from '@/lib/hotelUtils'

/** priceRange[1] at this value means "no price filter"; the real slider range comes from `priceBounds`. */
export const DEFAULT_HOTEL_PRICE_MAX = Number.MAX_SAFE_INTEGER

export const DEFAULT_HOTEL_FILTERS: HotelFiltersState = {
  priceRange: [0, DEFAULT_HOTEL_PRICE_MAX],
  starRating: [],
  guestRatingMin: null,
  propertyType: [],
  amenities: [],
  mealPlan: [],
  refundable: null,
}

function hotelMatchesFilters(hotel: Hotel, filters: HotelFiltersState): boolean {
  const startingPrice = getHotelStartingPrice(hotel)

  if (startingPrice < filters.priceRange[0] || startingPrice > filters.priceRange[1]) {
    return false
  }

  if (filters.starRating.length > 0 && !filters.starRating.includes(hotel.starRating)) {
    return false
  }

  if (filters.guestRatingMin !== null && hotel.guestRating < filters.guestRatingMin) {
    return false
  }

  if (filters.propertyType.length > 0 && !filters.propertyType.includes(hotel.propertyType)) {
    return false
  }

  if (filters.amenities.length > 0 && !filters.amenities.every((amenity) => hotel.amenities.includes(amenity))) {
    return false
  }

  if (filters.mealPlan.length > 0) {
    const mealPlans = hotel.rooms.flatMap((room) => room.rates.map((rate) => rate.mealPlan))
    if (!filters.mealPlan.some((plan) => mealPlans.includes(plan))) {
      return false
    }
  }

  if (filters.refundable !== null) {
    const rates = hotel.rooms.flatMap((room) => room.rates)
    if (!rates.some((rate) => rate.refundable === filters.refundable)) {
      return false
    }
  }

  return true
}

export function useHotelFilters(matchedHotels: Hotel[]) {
  const [filters, setFilters] = useState<HotelFiltersState>(DEFAULT_HOTEL_FILTERS)
  const [sortOption, setSortOption] = useState<HotelSortOption>('recommended')

  const filteredHotels = useMemo(() => {
    return matchedHotels.filter((hotel) => hotelMatchesFilters(hotel, filters))
  }, [matchedHotels, filters])

  const results = useMemo(() => {
    const sorted = [...filteredHotels]

    switch (sortOption) {
      case 'price_asc':
        return sorted.sort((a, b) => getHotelStartingPrice(a) - getHotelStartingPrice(b))
      case 'price_desc':
        return sorted.sort((a, b) => getHotelStartingPrice(b) - getHotelStartingPrice(a))
      case 'rating_desc':
        return sorted.sort((a, b) => b.guestRating - a.guestRating)
      case 'star_desc':
        return sorted.sort((a, b) => b.starRating - a.starRating || b.guestRating - a.guestRating)
      case 'reviews_desc':
        return sorted.sort((a, b) => b.guestReviewCount - a.guestReviewCount)
      case 'recommended':
      default:
        return sorted
    }
  }, [filteredHotels, sortOption])

  const updateFilter = <K extends keyof HotelFiltersState>(key: K, value: HotelFiltersState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters(DEFAULT_HOTEL_FILTERS)
  }

  const priceBounds = useMemo(() => {
    if (matchedHotels.length === 0) return { min: 0, max: 0 }
    const prices = matchedHotels.map(getHotelStartingPrice)
    return {
      min: Math.floor(Math.min(...prices) / 500) * 500,
      max: Math.ceil(Math.max(...prices) / 500) * 500,
    }
  }, [matchedHotels])

  const activeFilterCount =
    filters.starRating.length +
    filters.propertyType.length +
    filters.amenities.length +
    filters.mealPlan.length +
    (filters.guestRatingMin !== null ? 1 : 0) +
    (filters.refundable !== null ? 1 : 0) +
    (filters.priceRange[1] < priceBounds.max ? 1 : 0)
  const hasActiveFilters = activeFilterCount > 0

  // Highlights for the sort tabs, from the currently filtered hotels.
  const highlights = useMemo(() => {
    if (filteredHotels.length === 0) return null
    const by = (fn: (a: Hotel, b: Hotel) => number) => [...filteredHotels].sort(fn)[0]
    return {
      cheapest: by((a, b) => getHotelStartingPrice(a) - getHotelStartingPrice(b)),
      topRated: by((a, b) => b.guestRating - a.guestRating),
    }
  }, [filteredHotels])

  return {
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
    totalResults: matchedHotels.length,
    filteredCount: results.length,
  }
}