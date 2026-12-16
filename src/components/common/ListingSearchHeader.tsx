import type { ReactNode } from 'react'
import { Container } from '@/components/ui'

export function ListingSearchHeader({ children, id }: { children?: ReactNode; id?: string }) {
  return (
    <section className="bg-gradient-to-b from-[var(--color-background-soft)] to-[var(--color-background)] pt-3 sm:pt-5">
      {children && (
        <Container>
          <div id={id} className="rounded-[22px] border border-white bg-white/95 p-4 shadow-[var(--shadow-lg)] ring-1 ring-[var(--color-border-light)] backdrop-blur-sm sm:px-5 sm:py-4">
            {children}
          </div>
        </Container>
      )}
    </section>
  )
}
