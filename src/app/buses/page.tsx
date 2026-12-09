import type { Metadata } from 'next'
import { Container } from '@/components/ui'
import { searchBuses } from '@/services/busService'
import { BusSearchForm } from '@/components/search/BusSearchForm'
import { BusResults } from '@/components/buses/BusResults'

export const metadata: Metadata = {
  title: 'Bus Booking – Book Bus Tickets',
  description: 'Compare and book bus tickets with LemonTrip for convenient intercity travel.',
}
export const dynamic = 'force-dynamic'
interface BusesPageProps {
  searchParams: Promise<{ from?: string; to?: string; travelDate?: string }>
}
export default async function BusesPage({ searchParams }: BusesPageProps) {
  const params = await searchParams
  const { buses } = await searchBuses({ from: params.from, to: params.to, date: params.travelDate })
  const key = JSON.stringify([params.from, params.to, params.travelDate])
  return (
    <div className="bg-[var(--color-background)] pb-20">
      <section className="relative bg-[var(--color-background)]">
        <Container><div className="rounded-b-xl border border-t-0 border-[var(--color-border)] bg-white p-2.5 sm:px-4 sm:py-3">
          <BusSearchForm key={key} variant="bar" defaults={params} />
        </div></Container>
      </section>
      <Container className="pt-4"><BusResults key={key} buses={buses} {...params} /></Container>
    </div>
  )
}
