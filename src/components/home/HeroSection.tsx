import React from 'react'
import { TravelSearchWidget } from '@/components/search/TravelSearchWidget'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 pb-12 max-md:min-h-0 max-md:overflow-visible max-md:bg-[#f8f7ef] max-md:pb-12">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-neutral-900 max-md:bottom-[50%]">
        <div
          className="absolute inset-0 bg-cover bg-[position:35%_center] bg-no-repeat md:bg-[position:center_52%]"
          style={{ backgroundImage: "url('/home-mountain-hero.jpg')" }}
          role="img"
          aria-label="A hiker beside a stone cairn overlooking a snow-capped mountain valley"
        />
        <div className="absolute inset-0 bg-[rgba(3,31,24,0.28)] max-md:bg-[rgba(3,31,24,0.36)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/30 to-transparent" />
      </div>

      <div className="relative z-20 mx-3 max-w-[1120px] pt-[76px] sm:mx-6 md:pt-[108px] lg:mx-auto lg:px-8">
        <TravelSearchWidget />
      </div>
    </section>
  )
}