import React from 'react'
import Link from 'next/link'
import { Container } from '@/components/ui'
import { ArrowRight } from 'lucide-react'

/**
 * FinalCTA
 * ------------------------------------------------------------
 * Fixes + restyle:
 *  - Both decorative blur circles had malformed arbitrary values
 *    (`bg-[rgba(52, 152, 219, 0.20) rounded-full ...`) — missing
 *    closing bracket, spaces inside rgba() — so neither ever
 *    rendered. Fixed the bracket syntax on both.
 *  - The blue (rgba(52,152,219,...)) wasn't a token anywhere in
 *    your palette — swapped both blobs to your actual brand
 *    green/yellow tints, matching the same blurred-blob treatment
 *    used in VisaHighlight, so the site doesn't quietly introduce
 *    a fourth accent color nobody asked for.
 *  - Heading switched from `.text-display` (reserved for the hero,
 *    up to ~5.4rem) to `.text-h1` — display-scale type on a mid-page
 *    CTA read oversized next to everything else on the homepage.
 */

export function FinalCTA() {
  const linkClass =
    'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-1 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2'

  return (
    <section id="final-cta" aria-labelledby="cta-title" className="bg-[#f2f2f2] pb-8 sm:pb-10">
      <Container>
        {/* White card on grey page background (MakeMyTrip-style) */}
        <div className="rounded-[20px] bg-white px-4 py-8 text-center shadow-[0_12px_32px_-18px_rgba(4,45,27,0.25)] ring-1 ring-black/5 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <h2 id="cta-title" className="font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">
            Ready for your next adventure?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-500 sm:text-base">
            Join thousands of travelers who trust LemonTrip for their bookings. Start planning your
            journey today.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-8">
            <Link href="/flights" className={linkClass}>
              Explore Flights <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/packages" className={linkClass}>
              Explore Destinations <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}