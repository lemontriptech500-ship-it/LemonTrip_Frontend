import React from 'react'
import { CalendarCheck2, FileCheck2, Headset, Plane } from 'lucide-react'
import { Container } from '@/components/ui'

type FeatureIcon = 'travel' | 'booking' | 'visa' | 'support'

function FeatureIllustration({ type }: { type: FeatureIcon }) {
  const Icon = {
    travel: Plane,
    booking: CalendarCheck2,
    visa: FileCheck2,
    support: Headset,
  }[type]

  return <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
}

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
    icon: 'support' as const,
    title: 'Care you can count on',
    description: 'Our support team is ready to help before, during and after your trip.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" aria-labelledby="why-title" className="bg-[var(--color-background-soft)] py-10 sm:py-14">
      <Container>
        <div>
          <div className="min-w-0">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">The LemonTrip difference</p>
            <h2 id="why-title" className="font-heading text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-tight tracking-tight text-[var(--color-text-primary)] [font-family:Georgia,'Times_New_Roman',serif]">
              Why Choose LemonTrip
            </h2>
            <p className="mt-2 text-sm leading-snug text-[var(--color-text-muted)]">
              We are committed to providing you with the best travel booking experience.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.id}
                className="group rounded-2xl border border-[var(--color-border)] bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--green-2)]/45 hover:shadow-[0_16px_36px_-28px_rgba(4,45,27,0.6)] sm:p-6"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[var(--color-background-soft)] text-[var(--green-2)] transition-colors group-hover:bg-[#e8f4ec]">
                  <FeatureIllustration type={feature.icon} />
                </div>
                <div className="min-w-0">
                  <h3 className="mb-2 font-heading text-lg font-semibold leading-snug text-[var(--color-text-primary)]">{feature.title}</h3>
                  <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}