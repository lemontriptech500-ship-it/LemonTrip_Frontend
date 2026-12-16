import React from 'react'
import Link from 'next/link'
import { Container } from '@/components/ui'
import { ArrowRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section id="final-cta" aria-labelledby="cta-title" className="bg-white py-8 sm:py-10">
      <Container>
        <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-[26px] bg-[var(--green-dark)] px-5 py-7 text-white shadow-[0_22px_54px_-38px_rgba(4,45,27,0.8)] sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-9 lg:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-12 -z-10 h-48 w-48 rounded-full border border-white/10" />
          <div className="relative max-w-2xl">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffe679]">Start planning</p>
            <h2 id="cta-title" className="font-heading text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-tight tracking-tight text-white [font-family:Georgia,'Times_New_Roman',serif]">
              Where will you go next?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              Compare flights or browse handpicked holiday packages for your next trip.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-3 sm:shrink-0">
            <Link href="/flights" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#fad311] px-5 text-sm font-bold text-[var(--green-dark)] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Explore Flights <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/packages" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Browse holiday packages <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}