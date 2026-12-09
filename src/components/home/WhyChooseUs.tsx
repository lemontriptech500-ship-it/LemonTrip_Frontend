import React from 'react'
import { Container } from '@/components/ui'

type FeatureIcon = 'travel' | 'booking' | 'visa' | 'payments' | 'support' | 'information'

function FeatureIllustration({ type }: { type: FeatureIcon }) {
  const stroke = 'var(--green-dark)'
  const yellow = 'var(--yellow-soft)'

  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none" aria-hidden="true">
      {type === 'travel' && <>
        <circle cx="31" cy="42" r="13" fill="var(--yellow-soft)" stroke={stroke} strokeWidth="3" />
        <path d="M19 42h24M31 29c4 4 6 8 6 13s-2 9-6 13m0-26c-4 4-6 8-6 13s2 9 6 13" stroke={stroke} strokeWidth="2" />
        <path d="m9 40 9-11 3 2-5 9 13-7 3 3-16 13-7-1 6-8-6 3Z" fill={yellow} stroke={yellow} strokeWidth="2" strokeLinejoin="round" />
        <path d="m36 16 15-5-6 8 8 4-2 3-11-2-7 7-3-2 3-9-5-4 1-3 7 3Z" fill={stroke} />
      </>}
      {type === 'booking' && <>
        <rect x="13" y="14" width="36" height="39" rx="5" fill="var(--yellow-soft)" stroke={stroke} strokeWidth="3" />
        <path d="M22 10v9m18-9v9M14 25h34" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
        <path d="M22 33h6m8 0h5M22 42h6m8 0h3" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <circle cx="47" cy="46" r="11" fill={yellow} />
        <path d="m42 46 3 3 6-7" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      {type === 'visa' && <>
        <path d="m14 14 27-5 8 39-27 5-8-39Z" fill={stroke} />
        <circle cx="31" cy="29" r="9" stroke="var(--yellow-soft)" strokeWidth="2" />
        <path d="M22 29h18m-9-9c3 3 4 6 4 9s-1 6-4 9m0-18c-3 3-4 6-4 9s1 6 4 9" stroke="var(--yellow-soft)" strokeWidth="1.5" />
        <rect x="34" y="38" width="22" height="16" rx="3" fill={yellow} stroke={stroke} strokeWidth="2" />
        <text x="37" y="49" fill={stroke} fontSize="8" fontWeight="800">VISA</text>
        <path d="m49 13 2-5m5 11 5-2m-6 9 4 1" stroke={yellow} strokeWidth="2.5" strokeLinecap="round" />
      </>}
      {type === 'payments' && <>
        <path d="m32 7 21 9v15c0 13-9 22-21 27C20 53 11 44 11 31V16l21-9Z" fill={stroke} />
        <path d="m32 13 15 6v12c0 9-6 16-15 21-9-5-15-12-15-21V19l15-6Z" stroke="var(--yellow-soft)" strokeWidth="2" />
        <rect x="25" y="29" width="14" height="12" rx="3" fill={yellow} />
        <path d="M28 29v-4a4 4 0 0 1 8 0v4" stroke={yellow} strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="35" r="1.5" fill={stroke} />
      </>}
      {type === 'support' && <>
        <path d="M13 33v-5a19 19 0 0 1 38 0v5" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
        <rect x="9" y="29" width="9" height="16" rx="4" fill={yellow} stroke={stroke} strokeWidth="2" />
        <rect x="46" y="29" width="9" height="16" rx="4" fill={yellow} stroke={stroke} strokeWidth="2" />
        <circle cx="32" cy="31" r="12" fill="#f2c79d" />
        <path d="M20 30c1-13 23-17 25 1-4-2-7-6-8-9-4 5-10 8-17 8Z" fill={stroke} />
        <path d="M17 55c2-10 8-15 15-15s13 5 15 15" fill={stroke} />
        <path d="M23 34h.5m16-.5h.5" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="40" y="43" width="19" height="13" rx="5" fill={yellow} />
        <circle cx="46" cy="49" r="1" fill={stroke} /><circle cx="51" cy="49" r="1" fill={stroke} />
      </>}
      {type === 'information' && <>
        <rect x="13" y="8" width="34" height="48" rx="4" fill="var(--white)" stroke={stroke} strokeWidth="3" />
        <path d="M21 20h18M21 28h18M21 36h12" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <circle cx="47" cy="44" r="11" fill={yellow} />
        <path d="M47 43v7m0-12h.1" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <path d="m54 29 3-3m-1 10 4-1" stroke={yellow} strokeWidth="2.5" strokeLinecap="round" />
      </>}
    </svg>
  )
}

/**
 * WhyChooseUs
 * ------------------------------------------------------------
 * `align="center"` now works — SectionHeading has a centered
 * variant (title + description stacked, center-aligned) for
 * exactly this kind of "intro, then symmetric grid" section.
 *
 * The icon tiles use the shared yellow and deep-green brand colors.
 */

const features = [
  {
    id: 1,
    icon: 'travel' as const,
    title: 'Every trip, one place',
    description: 'Flights, stays, trains, buses and holidays come together in one booking experience.',
  },
  {
    id: 2,
    icon: 'booking' as const,
    title: 'Easy from start to finish',
    description: 'Compare options clearly and book your journey in a few simple steps.',
  },
  {
    id: 3,
    icon: 'visa' as const,
    title: 'Visa help when you need it',
    description: 'Get practical guidance and support through your visa application.',
  },
  {
    id: 4,
    icon: 'payments' as const,
    title: 'Care you can count on',
    description: 'Our support team is ready to help before, during and after your trip.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" aria-labelledby="why-title" className="bg-[#f2f2f2] pb-6 sm:pb-8">
      <Container>
        {/* White card on grey page background (MakeMyTrip-style) */}
        <div className="rounded-[20px] bg-white p-4 shadow-[0_12px_32px_-18px_rgba(4,45,27,0.25)] ring-1 ring-black/5 sm:p-6 lg:p-8">
          <div className="min-w-0">
            <h2 id="why-title" className="font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">
              Why Choose LemonTrip
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">
              We are committed to providing you with the best travel booking experience.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="flex min-h-28 gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(4,45,27,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-24px_rgba(4,45,27,0.55)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f6ec]">
                  <FeatureIllustration type={feature.icon} />
                </div>
                <div className="min-w-0">
                  <h3 className="mb-1.5 text-base font-bold leading-snug text-neutral-900">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}