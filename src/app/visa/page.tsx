import type { Metadata } from 'next'
import { VisaDirectory } from '@/components/visa/VisaDirectory'
import { mockVisaServices } from '@/data/visaServices'

export const metadata: Metadata = {
  title: 'Visa Services',
  description: 'Explore visa support, document checklists and processing timelines for popular destinations with LemonTrip.',
}

export default function VisaPage() {
  return (
    <div className="bg-[var(--color-background)] pb-20">
      <VisaDirectory services={mockVisaServices} />
    </div>
  )
}
