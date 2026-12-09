import { useState, useMemo } from 'react';
import { Flight, FlightFiltersState, SortOption } from '@/types/flights';
import { timeBucket } from '@/components/flights/flightFormat';

/** priceRange[1] === NO_PRICE_CAP means "no price filter" (works for any fare level, unlike a hard-coded 20000). */
export const NO_PRICE_CAP = Number.MAX_SAFE_INTEGER;

const emptyFilters = (): FlightFiltersState => ({
  stops: [],
  airlines: [],
  departureTime: [],
  priceRange: [0, NO_PRICE_CAP],
  refundable: null,
});

export function useFlightFilters(initialFlights: Flight[]) {
  const [filters, setFilters] = useState<FlightFiltersState>(emptyFilters);

  const [sortOption, setSortOption] = useState<SortOption>('recommended');

  const filteredFlights = useMemo(() => {
    return initialFlights.filter(flight => {
      if (filters.stops.length > 0 && !filters.stops.includes(flight.stops >= 2 ? 2 : flight.stops)) return false;
      if (filters.airlines.length > 0 && !filters.airlines.includes(flight.airline)) return false;
      if (filters.refundable !== null && flight.refundable !== filters.refundable) return false;
      if (flight.price < filters.priceRange[0] || flight.price > filters.priceRange[1]) return false;
      
      if (filters.departureTime.length > 0) {
        if (!filters.departureTime.includes(timeBucket(flight.departureTime))) return false;
      }
      
      return true;
    });
  }, [initialFlights, filters]);

  const sortedFlights = useMemo(() => {
    return [...filteredFlights].sort((a, b) => {
      switch (sortOption) {
        case 'price_asc': return a.price - b.price;
        case 'price_desc': return b.price - a.price;
        case 'duration_asc': return a.durationMinutes - b.durationMinutes;
        case 'departure_asc': return new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime();
        case 'departure_desc': return new Date(b.departureTime).getTime() - new Date(a.departureTime).getTime();
        case 'recommended':
        default:
          return 0; // Mock recommendation, preserve original order
      }
    });
  }, [filteredFlights, sortOption]);

  const updateFilter = <K extends keyof FlightFiltersState>(key: K, value: FlightFiltersState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(emptyFilters());

  const priceBounds = useMemo(() => {
    if (initialFlights.length === 0) return { min: 0, max: 0 };
    const prices = initialFlights.map(f => f.price);
    return {
      min: Math.floor(Math.min(...prices) / 500) * 500,
      max: Math.ceil(Math.max(...prices) / 500) * 500,
    };
  }, [initialFlights]);

  const activeFilterCount =
    filters.stops.length +
    filters.airlines.length +
    filters.departureTime.length +
    (filters.refundable !== null ? 1 : 0) +
    (filters.priceRange[1] < priceBounds.max ? 1 : 0);

  // Highlights for the sort tabs, taken from the currently filtered results.
  const highlights = useMemo(() => {
    if (filteredFlights.length === 0) return null;
    const by = (fn: (a: Flight, b: Flight) => number) => [...filteredFlights].sort(fn)[0];
    return {
      cheapest: by((a, b) => a.price - b.price),
      fastest: by((a, b) => a.durationMinutes - b.durationMinutes),
      earliest: by((a, b) => new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime()),
    };
  }, [filteredFlights]);

  return {
    filters,
    updateFilter,
    resetFilters,
    sortOption,
    setSortOption,
    results: sortedFlights,
    totalResults: initialFlights.length,
    filteredCount: sortedFlights.length,
    priceBounds,
    activeFilterCount,
    highlights,
  };
}