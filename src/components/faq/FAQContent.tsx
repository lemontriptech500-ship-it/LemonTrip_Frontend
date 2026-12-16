'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, CircleHelp, Search } from 'lucide-react'

const faqGroups = [
  {
    id: 'bookings',
    label: 'Bookings',
    questions: [
      {
        question: 'Where can I search for flights, hotels, trains, buses, or holiday packages?',
        answer: 'Choose a travel category in the search panel on the home page, enter your trip details, and submit that category’s search form.',
        href: '/',
        link: 'Start a search',
      },
      {
        question: 'How do I view my trips?',
        answer: 'Open My Trip to review your bookings. You may be asked to sign in before accessing your booking details.',
        href: '/bookings',
        link: 'Open My Trip',
      },
      {
        question: 'Can I change or cancel a booking?',
        answer: 'Change and cancellation options depend on the fare, service provider, and booking terms. Check the details for your trip or contact support for help.',
        href: '/contact',
        link: 'Contact support',
      },
    ],
  },
  {
    id: 'payments',
    label: 'Payments',
    questions: [
      {
        question: 'Which payment methods can I use?',
        answer: 'Available payment methods are shown during checkout and may vary by service or booking.',
        href: '/checkout',
        link: 'Go to checkout',
      },
      {
        question: 'My payment went through, but I cannot see my booking. What should I do?',
        answer: 'Check My Trip for the latest booking status. If it is still missing, contact support with your booking or payment reference so the team can look into it. Avoid starting another payment until the status is clear.',
        href: '/bookings',
        link: 'Check My Trip',
      },
      {
        question: 'Can I use my LemonTrip wallet?',
        answer: 'If wallet payment is available for your booking, you can select it during checkout. Your current wallet balance is available in Wallet.',
        href: '/wallet',
        link: 'View Wallet',
      },
    ],
  },
  {
    id: 'offers',
    label: 'Offers',
    questions: [
      {
        question: 'Where can I find current offers and use a coupon?',
        answer: 'Browse the Offers page for available promotions. If a coupon applies to your booking, enter it during checkout and confirm that the discount is reflected before paying.',
        href: '/offers',
        link: 'Explore offers',
      },
    ],
  },
  {
    id: 'travel-services',
    label: 'Travel services',
    questions: [
      {
        question: 'Where can I find visa service information?',
        answer: 'Visit Visa to explore available services and destination requirements.',
        href: '/visa',
        link: 'Explore visa services',
      },
      {
        question: 'Can I get help planning an itinerary?',
        answer: 'Use the AI Trip Planner to shape a day-by-day itinerary around your destination, interests, and budget.',
        href: '/trip-planner',
        link: 'Open the trip planner',
      },
      {
        question: 'How can I request help with a booking?',
        answer: 'Send your question through our support form and include your booking reference if you have one.',
        href: '/contact',
        link: 'Submit a support request',
      },
    ],
  },
] as const

type FAQGroupId = (typeof faqGroups)[number]['id']

export function FAQContent() {
  const [query, setQuery] = useState('')
  const [activeGroup, setActiveGroup] = useState<'all' | FAQGroupId>('all')
  const normalizedQuery = query.trim().toLowerCase()

  const visibleGroups = useMemo(() => faqGroups
    .filter((group) => activeGroup === 'all' || group.id === activeGroup)
    .map((group) => ({
      ...group,
      questions: group.questions.filter((item) =>
        !normalizedQuery || `${item.question} ${item.answer}`.toLowerCase().includes(normalizedQuery)
      ),
    }))
    .filter((group) => group.questions.length > 0), [activeGroup, normalizedQuery])
  const resultCount = visibleGroups.reduce((count, group) => count + group.questions.length, 0)

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-8">
      <section aria-label="Frequently asked questions" className="min-w-0">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[linear-gradient(145deg,#fff_0%,#fff_70%,#f3f9f5_100%)] p-4 shadow-[0_14px_36px_-30px_rgba(4,45,27,0.65)] sm:p-6">
          <label htmlFor="faq-search" className="mb-2 block text-sm font-bold text-[var(--color-text-primary)]">
            What can we help you find?
          </label>
          <div className="relative">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search bookings, payments, offers..."
              className="h-12 w-full rounded-xl border border-[var(--color-border)] bg-white pl-11 pr-4 text-sm text-[var(--color-text-primary)] outline-none transition focus:border-[var(--green-2)] focus:ring-2 focus:ring-[var(--green-2)]/15"
            />
          </div>

          <nav aria-label="FAQ categories" className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              { id: 'all', label: 'All questions' },
              ...faqGroups.map(({ id, label }) => ({ id, label })),
            ].map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={activeGroup === category.id}
                onClick={() => setActiveGroup(category.id as 'all' | FAQGroupId)}
                className={`inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)] ${
                  activeGroup === category.id
                    ? 'border-[var(--green-dark)] bg-[var(--green-dark)] text-white'
                    : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--green-2)] hover:text-[var(--green-dark)]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </nav>
        </div>

        <p role="status" aria-live="polite" className="mb-4 mt-5 text-xs font-medium text-[var(--color-text-muted)]">
          {resultCount} {resultCount === 1 ? 'answer' : 'answers'} found
        </p>

        {visibleGroups.length > 0 ? (
          <div className="space-y-7">
            {visibleGroups.map((group) => (
              <section key={group.id} aria-labelledby={`${group.id}-faq-heading`}>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 id={`${group.id}-faq-heading`} className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--green-dark)]">
                    {group.label}
                  </h2>
                  <span className="text-xs tabular-nums text-[var(--color-text-muted)]">{group.questions.length}</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_12px_30px_-28px_rgba(4,45,27,0.65)]">
                  {group.questions.map((item, index) => (
                    <details
                      key={item.question}
                      className={index > 0 ? 'border-t border-[var(--color-border)]' : undefined}
                    >
                      <summary className="group flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-[var(--color-text-primary)] marker:hidden hover:bg-[var(--color-background-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--green-2)] sm:px-5">
                        <span>{item.question}</span>
                        <ChevronDown size={18} aria-hidden="true" className="shrink-0 text-[var(--green-2)] transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="px-4 pb-5 pt-1 sm:px-5">
                        <p className="max-w-3xl text-sm leading-6 text-[var(--color-text-secondary)]">{item.answer}</p>
                        {'href' in item && item.href && (
                          <Link
                            href={item.href}
                            className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg text-xs font-bold text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
                          >
                            {item.link} <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-background-soft)] px-5 py-10 text-center">
            <CircleHelp size={28} aria-hidden="true" className="mx-auto text-[var(--green-2)]" />
            <h2 className="mt-3 text-base font-bold text-[var(--color-text-primary)]">No matching answers</h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Try another search or ask our team for help.</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setActiveGroup('all') }}
              className="mt-3 min-h-10 rounded-lg px-3 text-sm font-bold text-[var(--green-dark)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-2)]"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <aside className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background-soft)] p-5 sm:p-6 lg:sticky lg:top-[calc(var(--site-header-height)+1rem)]">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[var(--green-dark)] shadow-sm">
          <CircleHelp size={22} aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[var(--color-text-primary)]">Still need a hand?</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">
          Our support team can help with booking questions and next steps.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--green-dark)] px-4 text-sm font-bold text-white transition-colors hover:bg-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
        >
          Contact support <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <p className="mt-4 border-t border-[var(--color-border)] pt-4 text-xs leading-5 text-[var(--color-text-muted)]">
          For booking questions, include your booking reference when contacting us.
        </p>
      </aside>
    </div>
  )
}
