import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui'
import { Globe2, FileText, ArrowRight } from 'lucide-react'

/**
 * A focused visa promotion with clear hierarchy, concise copy,
 * and a bright destination image against the LemonTrip palette.
 */

const STEPS = [
  { number: '01', title: 'Choose your visa', detail: 'Find the right service for your destination.' },
  { number: '02', title: 'Prepare your documents', detail: 'Follow a clear checklist with expert guidance.' },
  { number: '03', title: 'Track your application', detail: 'Stay updated as your application progresses.' },
]

export function VisaHighlight() {
  return (
    <section id="visa-services" aria-labelledby="visa-title" className="bg-[#f2f2f2] pb-6 sm:pb-8">
      <Container>
        {/* White card on grey page background (MakeMyTrip-style) */}
        <div className="flex flex-col items-center gap-8 rounded-[20px] bg-white p-4 shadow-[0_12px_32px_-18px_rgba(4,45,27,0.25)] ring-1 ring-black/5 sm:p-6 lg:flex-row lg:gap-12 lg:p-8">
          <div className="min-w-0 flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e6f6ec] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-neutral-900">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--green-2)] text-white">
                <Globe2 size={10} strokeWidth={3} aria-hidden="true" />
              </span>
              LemonTrip Visa Services
            </div>

            <h2 id="visa-title" className="max-w-2xl font-heading text-[clamp(1.65rem,7vw,2.25rem)] font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">
              Visa planning, <span className="text-[var(--green-2)]">Made simple.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500 sm:text-base">
              Find the right service, prepare your documents, and follow your application with expert guidance at every step.
            </p>

            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.number} className="border-t border-[var(--color-border)] pt-3">
                  <span className="text-xs font-bold tracking-widest text-[var(--green-2)]">{step.number}</span>
                  <p className="mt-1 text-sm font-semibold text-neutral-900">{step.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-500">{step.detail}</p>
                </li>
              ))}
            </ol>

            <Link
              href="/visa"
              className="mt-6 inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2"
            >
              Explore Visa Services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="relative block aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[var(--color-surface-secondary)] lg:aspect-[4/4.2] lg:w-[340px] lg:shrink-0">
            <Image
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1000&q=85"
              alt="Traveller preparing documents for an international journey"
              fill
              sizes="(max-width: 1024px) 100vw, 340px"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.6)] via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sm font-semibold text-white">
              <FileText size={16} aria-hidden="true" />
              Support for every step
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}