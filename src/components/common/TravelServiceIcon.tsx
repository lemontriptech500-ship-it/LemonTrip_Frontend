import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface TravelServiceIconProps {
  icon: LucideIcon
  active?: boolean
}

export function TravelServiceIcon({ icon: Icon, active = false }: TravelServiceIconProps) {
  return (
    <Icon
      className={cn(
        'h-[21px] w-[21px] text-[var(--color-text-secondary)] transition-colors group-hover:text-[var(--green-dark)] md:h-[27px] md:w-[27px]',
        active && 'text-[var(--green-dark)]',
      )}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  )
}
