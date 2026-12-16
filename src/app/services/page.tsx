import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BadgePercent,
  BookOpenText,
  BusFront,
  CarFront,
  FileText,
  Headset,
  Hotel,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  TrainFront,
} from 'lucide-react'
import { Container } from '@/components/ui'
import { PageIntro } from '@/components/common/PageIntro'

export const metadata: Metadata = {
  title: 'Explore LemonTrip',
  description: 'Explore LemonTrip flights, stays, transport, holidays, travel essentials, and support.',
}

const serviceCategories = [
  {
    id: 'travel',
    label: 'Travel & stays',
    title: 'Get where you want to go',
    description: 'Compare ways to travel and find a stay that fits your plans.',
    services: [
      { title: 'Flights', description: 'Compare routes, choose your fare, and plan domestic or international flights.', href: '/flights', icon: Plane, action: 'Search flights' },
      { title: 'Hotels', description: 'Find comfortable stays with flexible room, date, and guest options.', href: '/hotels', icon: Hotel, action: 'Find a stay' },
      { title: 'Trains', description: 'Explore routes and travel classes for journeys across India.', href: '/trains', icon: TrainFront, action: 'Search trains' },
      { title: 'Buses', description: 'Plan practical city-to-city journeys with a simple bus search.', href: '/buses', icon: BusFront, action: 'Search buses' },
      { title: 'Cabs', description: 'Arrange city rides, airport pickups, and trips beyond the city.', href: '/cabs', icon: CarFront, action: 'Find a cab' },
    ],
  },
  {
    id: 'planning',
    label: 'Plan a trip',
    title: 'Make the journey your own',
    description: 'Turn travel inspiration into a trip that feels personal.',
    services: [
      { title: 'Holiday packages', description: 'Discover curated itineraries with stays, experiences, and memorable escapes.', href: '/packages', icon: Sparkles, action: 'Explore holidays' },
      { title: 'AI trip planner', description: 'Shape your ideas into a personalized itinerary, at your own pace.', href: '/trip-planner', icon: MapPin, action: 'Plan a trip' },
    ],
  },
  {
    id: 'essentials',
    label: 'Travel essentials',
    title: 'The details that make travel easier',
    description: 'Find useful guidance, inspiration, and offers for your next journey.',
    services: [
      { title: 'Visa services', description: 'Understand destination requirements and get guided support for travel documents.', href: '/visa', icon: FileText, action: 'Explore visa services' },
      { title: 'Travel offers', description: 'Browse available promotions across travel services.', href: '/offers', icon: BadgePercent, action: 'View offers' },
      { title: 'Travel stories', description: 'Discover destination ideas and practical travel inspiration.', href: '/blog', icon: BookOpenText, action: 'Read stories' },
    ],
  },
  {
    id: 'support',
    label: 'Help & support',
    title: 'Here when you need us',
    description: 'Get in touch with the LemonTrip team for help with your plans.',
    services: [
      { title: 'Contact & help', description: 'Talk to our team about bookings, travel questions, and support.', href: '/contact', icon: Headset, action: 'Get in touch' },
      { title: 'Travel insurance', description: 'Ask our team about travel protection options for your journey.', href: '/contact', icon: ShieldCheck, action: 'Talk to our team' },
    ],
  },
]

const categoryNav = [
  { label: 'All services', href: '#all-services' },
  ...serviceCategories.map(({ id, label }) => ({ label, href: `#${id}` })),
]

export default function ServicesPage() {
  return (
    <div className="bg-white pb-12 sm:pb-16">
      <PageIntro
        title="Explore LemonTrip"
        description="Everything for your journey, thoughtfully brought together—from getting there to the details along the way."
      >
        <Link href="/contact" className="offer-action">
          Talk to our team <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </PageIntro>

      <Container id="all-services">
        <nav
          aria-label="Explore service categories"
          className="sticky top-[calc(var(--site-header-height)+0.5rem)] z-30 -mx-1 mb-8 flex gap-2 overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-white/95 p-2 shadow-[var(--shadow-md)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mb-10"
        >
          {categoryNav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={`inline-flex min-h-10 shrink-0 items-center rounded-xl px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)] ${
                index === 0
                  ? 'bg-[var(--green-dark)] text-white hover:bg-[var(--green-2)]'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-background-soft)] hover:text-[var(--green-dark)]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="space-y-12 sm:space-y-16">
          {serviceCategories.map((category) => (
            <section key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`} className="scroll-mt-32">
              <div className="mb-5 flex flex-col gap-2 border-b border-[var(--color-border)] pb-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--green-2)]">{category.label}</p>
                  <h2 id={`${category.id}-heading`} className="mt-1 font-heading text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                    {category.title}
                  </h2>
                </div>
                <p className="max-w-lg text-sm leading-6 text-[var(--color-text-muted)]">{category.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {category.services.map((service) => {
                  const Icon = service.icon
                  return (
                    <article
                      key={service.title}
                      className="group flex min-h-52 flex-col rounded-2xl border border-[var(--color-border)] bg-[linear-gradient(145deg,#fff_0%,#fff_68%,#f4faf6_100%)] p-5 shadow-[0_12px_30px_-26px_rgba(4,45,27,0.65)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--green-2)]/45 hover:shadow-[var(--shadow-lg)] sm:p-6"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--green-dark)] transition-colors group-hover:bg-[var(--green-dark)] group-hover:text-white">
                        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold text-[var(--color-text-primary)]">{service.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-[var(--color-text-secondary)]">{service.description}</p>
                      <Link
                        href={service.href}
                        className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 rounded-lg text-sm font-bold text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
                      >
                        {service.action}
                        <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </article>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background-soft)] p-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 shrink-0 text-[var(--green-2)]" size={23} aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-[var(--color-text-primary)]">A smoother way to plan</h2>
              <p className="mt-1 text-sm leading-6 text-[var(--color-text-secondary)]">
                Clear information and support when you need it, at every step of your journey.
              </p>
            </div>
          </div>
          <Link
            href="/packages"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--green-dark)] px-5 text-sm font-bold text-white transition-colors hover:bg-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
          >
            Start planning <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </Container>
    </div>
  )
}
