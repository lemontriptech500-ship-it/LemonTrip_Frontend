import Image from 'next/image'
import { Flag } from 'lucide-react'
import { cn } from '@/lib/utils'

const countryCodes: ReadonlyMap<string, string> = new Map([
  ['united kingdom', 'gb'],
  ['france', 'fr'],
  ['australia', 'au'],
  ['united states', 'us'],
  ['singapore', 'sg'],
  ['thailand', 'th'],
])

export function CountryFlag({ country, className }: { country: string; className?: string }) {
  const code = countryCodes.get(country.trim().toLowerCase())

  return (
    <span className={cn('relative inline-grid place-items-center overflow-hidden rounded-lg bg-neutral-100', className)}>
      {code ? <Image src={`/listing-images/flag-${code}.png`} alt={`${country} flag`} fill sizes="(max-width: 639px) 112px, 240px" className="object-contain p-2 sm:p-3" /> : <Flag aria-hidden="true" className="size-8 text-[var(--green-dark)]" />}
    </span>
  )
}
