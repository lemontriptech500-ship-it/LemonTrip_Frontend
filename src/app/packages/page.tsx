import type { Metadata } from 'next'
import { searchPackages } from '@/services/packageService'
import { PackageExplorer } from '@/components/packages/PackageExplorer'

export const metadata: Metadata = {
  title: 'Holiday Packages',
  description: 'Explore curated travel packages and tours with LemonTrip.',
}

export const dynamic = 'force-dynamic'

export default async function PackagesPage() {
  const { packages } = await searchPackages({})
  return (
    <div className="bg-[var(--color-background)] pb-20">
      <PackageExplorer packages={packages} />
    </div>
  )
}
