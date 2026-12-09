import type { Hotel } from '@/types/hotels'

/** Guest ratings in this project are out of 5. */
export function ratingLabel(rating: number): string {
  if (rating >= 4.5) return 'Exceptional'
  if (rating >= 4) return 'Excellent'
  if (rating >= 3.5) return 'Very good'
  if (rating >= 3) return 'Good'
  return 'Fair'
}

export const hasFreeCancellation = (hotel: Hotel) => hotel.rooms.some((r) => r.rates.some((rate) => rate.refundable))

export const hasBreakfast = (hotel: Hotel) =>
  hotel.amenities.includes('breakfast') || hotel.rooms.some((r) => r.rates.some((rate) => rate.mealPlan !== 'room_only'))
