import React from 'react'
import { FlightPageHero } from '@/components/flights/FlightPageHero'

/**
 * Save as: src/app/trains/[trainId]/layout.tsx
 * Banner behind the transparent header on the train route details page.
 * Nested inside your existing src/app/trains/layout.tsx (metadata only).
 */
export default function TrainRouteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="print:hidden">
        <FlightPageHero
          compact
          breadcrumbOnly
          title="Book your train journey"
        />
      </div>
      {children}
    </>
  )
}
