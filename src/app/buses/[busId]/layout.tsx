import React from 'react'
import { FlightPageHero } from '@/components/flights/FlightPageHero'

/**
 * Save as: src/app/buses/[busId]/layout.tsx
 * Banner behind the transparent header on the bus ride details page.
 */
export default function BusRideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="print:hidden">
        <FlightPageHero
          compact
          breadcrumbOnly
          title="Book your bus ride"
        />
      </div>
      {children}
    </>
  )
}
