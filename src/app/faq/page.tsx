import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/common/PageIntro'
import { Container } from '@/components/ui'
import { FAQContent } from '@/components/faq/FAQContent'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers about LemonTrip bookings, payments, travel services, and support.',
}

export default function FAQPage() {
  return (
    <div className="bg-white pb-12 sm:pb-16">
      <PageIntro
        title="Frequently asked questions"
        description="A little clarity for every step of your journey, from planning to booking."
      >
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--green-dark)] px-4 text-sm font-bold text-white transition-colors hover:bg-[var(--green-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]"
        >
          Contact support <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </PageIntro>
      <Container>
        <FAQContent />
      </Container>
    </div>
  )
}
