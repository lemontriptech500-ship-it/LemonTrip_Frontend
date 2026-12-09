import type { Metadata } from 'next'
import { Container } from '@/components/ui'
import { OffersGallery } from '@/components/offers/OffersGallery'
import { PageIntro } from '@/components/common/PageIntro'
import { featuredOffers } from '@/data/offers'

export const metadata: Metadata = {
  title: 'Offers',
  description: 'Discover current promotions across flights, stays, packages, and visa support.',
}

export const dynamic = 'force-dynamic'

export default function OffersPage() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  const activeOffers = featuredOffers.filter((offer) => !offer.validTill || offer.validTill >= today)

  return (
    <div className="bg-white pb-10 sm:pb-14">
      <PageIntro title="Exclusive offers" description="Explore current deals on flights, stays, holidays and more." />
      <Container>
        <OffersGallery offers={activeOffers} />
      </Container>
    </div>
  )
}
