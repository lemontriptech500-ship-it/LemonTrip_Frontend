import type { ReactNode } from 'react'
import { Container } from '@/components/ui'

export function ListingSearchHeader({ children, id }: { children?: ReactNode; id?: string }) {
  return (
    <section className="bg-[var(--color-background)] pt-3 sm:pt-5">
      {children && (
        <Container>
          <div id={id} className="rounded-2xl border border-[var(--color-border)] bg-white p-4 sm:px-5 sm:py-4">
            {children}
          </div>
        </Container>
      )}
    </section>
  )
}
