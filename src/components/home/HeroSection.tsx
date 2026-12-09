import React from 'react'
import { TravelSearchWidget } from '@/components/search/TravelSearchWidget'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 pb-12 max-md:min-h-0 max-md:overflow-visible max-md:bg-[#f8f7ef] max-md:pb-12">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-neutral-900 max-md:bottom-[50%]">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat md:hidden"
          style={{
            backgroundImage: "url('/heroImage.png')",
            backgroundPosition: '62% 58%',
            backgroundSize: 'cover',
          }}
          role="img"
          aria-label="A traveller overlooking a coastal destination as a LemonTrip aircraft flies overhead"
        />
        <div
          className="absolute inset-0 hidden bg-cover bg-no-repeat md:block"
          style={{
            backgroundImage: "url('/heroImage.png')",
            backgroundPosition: 'center 72%',
            backgroundSize: 'cover',
          }}
          role="img"
          aria-label="A traveller overlooking a coastal destination as a LemonTrip aircraft flies overhead"
        />
        <div className="absolute inset-0 bg-[rgba(3,31,24,0.28)] max-md:bg-[rgba(3,31,24,0.36)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/30 to-transparent" />
              </div>

      <div className="relative z-20 mx-3 max-w-[1120px] pt-[108px] sm:mx-6 lg:mx-auto lg:px-8">
        <TravelSearchWidget />
      </div>
    </section>
  )
}