import { SUPPORT_PHONE, SUPPORT_PHONE_HREF } from '@/constants'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { PageIntro } from '@/components/common/PageIntro'
import { ContactForm } from '@/components/contact/ContactForm'
import { Card, Container } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Contact LemonTrip | Travel & Booking Support',
  description: 'Contact LemonTrip for travel, booking, and customer support.',
}

const contactMethods = [
  { label: 'Email', value: 'lemontripindia@gmail.com', href: 'mailto:lemontripindia@gmail.com', icon: Mail },
  { label: 'Phone', value: SUPPORT_PHONE, href: SUPPORT_PHONE_HREF, icon: Phone },
]

export default function ContactPage() {
  return (
    <div className="bg-white pb-10 sm:pb-14">
      <PageIntro title="Contact & help" description="Get help with a booking, a destination, or planning your next trip." />

      <Container>
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-6">
          <Card className="p-4 sm:p-6">
            <h2 className="font-heading text-xl font-bold text-black sm:text-2xl">Send us a message</h2>
            <p className="mb-5 mt-1 text-sm leading-6 text-neutral-600">Tell us what you need help with so we can direct your request to the right team.</p>
            <ContactForm />
          </Card>

          <aside aria-label="Other ways to get help" className="space-y-4">
            <Card className="p-4 sm:p-6">
              <h2 className="font-heading text-xl font-bold text-black">Contact our team</h2>
              <ul className="mt-3 space-y-2">
                {contactMethods.map(({ label, value, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 transition-colors hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-neutral-200 text-black"><Icon size={17} aria-hidden="true" /></span>
                      <span className="min-w-0">
                        <span className="block text-xs text-neutral-600">{label}</span>
                        <span className="block break-words text-sm font-semibold text-black">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-2 text-sm text-neutral-600"><MapPin size={16} className="shrink-0" aria-hidden="true" /> India, serving travellers worldwide</p>
            </Card>

            <Card className="p-4 sm:p-6">
              <h2 className="font-heading text-xl font-bold text-black">Find your trip details</h2>
              <p className="mt-1 text-sm leading-6 text-neutral-600">Review your booking references and payment status in My Bookings.</p>
              <Link href="/bookings" className="offer-action mt-1">
                Go to my bookings <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Card>
          </aside>
        </div>
      </Container>
    </div>
  )
}
