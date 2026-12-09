import type { ReactNode } from 'react'
import { Container } from '@/components/ui'

export function ListingSearchHeader({ children }: { children: ReactNode; image?: string }) {
  return <section className="relative bg-[var(--color-background)]">
    <Container><div className="rounded-b-xl border border-t-0 border-[var(--color-border)] bg-white p-2.5 sm:px-4 sm:py-3">{children}</div></Container>
  </section>
}
