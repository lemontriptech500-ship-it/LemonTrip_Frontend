import Image from 'next/image'
import { Plane } from 'lucide-react'
import { cn } from '@/lib/utils'

const logoFiles: ReadonlyMap<string, string> = new Map([
  ['6E', 'airline-6E.png'],
  ['AI', 'airline-AI.png'],
  ['IX', 'airline-IX.png'],
  ['QP', 'airline-QP.png'],
  ['SG', 'airline-SG.png'],
  ['UK', 'airline-UK.svg'],
])

export function AirlineLogo({ code, className }: { code?: string | null; className?: string }) {
  const logo = logoFiles.get(code?.trim().toUpperCase() ?? '')

  return (
    <span aria-hidden="true" className={cn('relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-neutral-100 bg-white', className)}>
      {logo ? <Image src={`/listing-images/${logo}`} alt="" fill sizes="48px" className="object-contain p-1.5" /> : <Plane size={19} className="text-[var(--green-dark)]" />}
    </span>
  )
}
