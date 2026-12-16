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
    <section id="visa-services" aria-labelledby="visa-title" className="bg-white py-10 sm:py-14">
      <Container>
        <div className="flex flex-col items-center gap-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#f7f8f3] p-5 sm:p-8 lg:flex-row lg:gap-12 lg:p-10">
          <div className="min-w-0 flex-1">
            <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--green-2)]">
              <Globe2 size={15} strokeWidth={1.8} aria-hidden="true" />
              LemonTrip Visa Services
            </div>

            <h2 id="visa-title" className="max-w-2xl font-heading text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-tight tracking-tight text-[var(--color-text-primary)] [font-family:Georgia,'Times_New_Roman',serif]">
              Visa planning, <span className="text-[var(--green-2)]">made simpler.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Find the right service, prepare your documents, and follow your application with expert guidance at every step.
            </p>

            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.number} className="border-t border-[var(--color-border)] pt-3">
                    <span className="text-[10px] font-bold tracking-[0.16em] text-[var(--green-2)]">{step.number}</span>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">{step.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">{step.detail}</p>
                </li>
              ))}
            </ol>

            <Link
              href="/visa"
              className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-[var(--green-2)] px-1 text-sm font-semibold text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2"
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