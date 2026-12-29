import type { Metadata } from 'next'
import { FAQContent } from '@/components/faq/FAQContent'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers about LemonTrip bookings, payments, travel services, and support.',
}

export default function FAQPage() {
  return <FAQContent />
}
