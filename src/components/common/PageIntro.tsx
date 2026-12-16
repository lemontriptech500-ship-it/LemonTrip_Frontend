import type { ReactNode } from 'react'
import { Container } from '@/components/ui'

interface PageIntroProps {
  title: string
  description: string
  children?: ReactNode
}

export function PageIntro({ title, description, children }: PageIntroProps) {
  return (
    <Container className="pb-5 pt-6 sm:pb-6 sm:pt-8">
      <div className="relative isolate flex flex-col gap-4 overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-gradient-to-br from-white via-white to-[var(--color-background-soft)] px-5 py-5 shadow-[var(--shadow-md)] sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:px-7 sm:py-6">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 -z-10 h-48 w-48 rounded-full bg-[var(--color-primary-soft)] opacity-70 blur-3xl" />
        <div>
          <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--green-2)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--yellow)]" />
            LemonTrip · Travel, made simple
          </p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-text-secondary)]">{description}</p>
        </div>
        {children}
      </div>
    </Container>
  )
}
