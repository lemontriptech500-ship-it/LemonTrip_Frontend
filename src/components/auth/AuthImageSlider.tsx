'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'

/** These three files live in the frontend's /public folder. */
const SLIDES = [
  { src: '/goa2.jpg', alt: 'Old fort and lighthouse in Goa', place: 'Goa' },
  { src: '/goa3.jpg', alt: 'Sunset over a Goa beach', place: 'Goa beaches' },
  { src: '/manali5.jpg', alt: 'Snowy mountain road near Manali', place: 'Manali' },
]

const PERKS = ['One place for every itinerary', 'Faster checkout on every booking', 'Save trips to your wishlist']
const AUTOPLAY_MS = 4500

/**
 * Left panel of the login pop-up: a looping image slider with arrows and dots
 * (like MakeMyTrip), with the heading and perks fixed on top of the images.
 */
export function AuthImageSlider({ heading }: { heading: string }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const go = useCallback((next: number) => setIndex((next + SLIDES.length) % SLIDES.length), [])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % SLIDES.length), AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <aside
      className="relative hidden w-[360px] shrink-0 overflow-hidden bg-neutral-900 lg:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Travel destinations"
    >
      {/* Sliding track */}
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {SLIDES.map((slide, slideIndex) => (
          <div
            key={slide.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${SLIDES.length}`}
            aria-hidden={slideIndex !== index}
            className="relative h-full w-full shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={slide.alt} className="h-full w-full object-cover" draggable={false} />
          </div>
        ))}
      </div>

      {/* Light scrim only behind the text at the bottom so the photos stay bright */}
      <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/75 via-black/35 to-transparent" aria-hidden="true" />

      {/* Fixed copy */}
      <div className="relative flex h-full flex-col justify-end p-6 pb-16 text-white">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--yellow)]">{SLIDES[index].place}</p>
        <h2 className="mt-2 text-2xl font-semibold leading-tight [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]">{heading}</h2>
        <ul className="mt-4 space-y-2.5 text-[13px] text-white/90">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--yellow)] text-[var(--green-dark)]">
                <Check size={10} strokeWidth={3} aria-hidden="true" />
              </span>
              {perk}
            </li>
          ))}
        </ul>
      </div>

      {/* Arrows + dots */}
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3 text-white">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous image"
          className="flex h-6 w-6 items-center justify-center rounded-full bg-black/30 transition hover:bg-black/50"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1.5">
          {SLIDES.map((slide, dotIndex) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(dotIndex)}
              aria-label={`Show image ${dotIndex + 1}`}
              aria-current={dotIndex === index}
              className={`h-2 rounded-full transition-all ${dotIndex === index ? 'w-5 bg-[var(--yellow)]' : 'w-2 bg-white/60 hover:bg-white'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next image"
          className="flex h-6 w-6 items-center justify-center rounded-full bg-black/30 transition hover:bg-black/50"
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}