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
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-black sm:text-4xl">{title}</h1>
          <p className="mt-1.5 max-w-xl text-sm leading-6 text-neutral-600">{description}</p>
        </div>
        {children}
      </div>
    </Container>
  )
}
