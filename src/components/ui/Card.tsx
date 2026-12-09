import React from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  padding?: 'none' | 'sm' | 'md' | 'lg'
  shadow?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
  fullHeight?: boolean
  className?: string
  children: React.ReactNode
  id?: string
  role?: string
}

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

const shadowStyles = {
  none: '',
  sm: 'shadow-[var(--card-shadow,var(--shadow-sm))]',
  md: 'shadow-[var(--shadow-md)]',
  lg: 'shadow-[var(--shadow-lg)]',
}

export function Card({
  padding = 'md',
  shadow = 'sm',
  hover = false,
  fullHeight = false,
  className,
  children,
  id,
  role,
}: CardProps) {
  return (
    <div
      id={id}
      role={role}
      className={cn(
        'rounded-[var(--card-radius,var(--radius-xl))] border border-[var(--card-border,var(--color-border-light))] bg-[var(--color-surface)]',
        paddingStyles[padding],
        shadowStyles[shadow],
        hover && 'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] hover:border-[var(--color-border-strong)]',
        fullHeight && 'h-full',
        className,
      )}
    >
      {children}
    </div>
  )
}
