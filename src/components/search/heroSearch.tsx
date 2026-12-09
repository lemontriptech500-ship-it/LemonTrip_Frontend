import React from 'react'
import { ArrowRightLeft, Search } from 'lucide-react'

/**
 * Shared pieces for the MakeMyTrip-style hero search card
 * (used by the Train, Bus and Package forms' `variant="hero"`).
 */

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const heroLabel = 'mb-1 flex items-center gap-1 text-[13px] font-medium text-neutral-500'

export const heroCell =
  'min-w-0 rounded-xl border border-neutral-200 px-5 py-4 transition-colors hover:bg-[#f2f8f4] focus-within:bg-[#f2f8f4] lg:rounded-none lg:border-0 lg:border-r lg:border-neutral-200 lg:last:border-r-0'

/** Applied on a wrapper around <DatePicker/> to make its trigger borderless. */
export const heroDateSkin =
  '[&_button]:!h-auto [&_button]:!min-h-[4.25rem] [&_button]:!items-start [&_button]:!rounded-none [&_button]:!border-0 [&_button]:!bg-transparent [&_button]:!px-0 [&_button]:!py-0 [&_button]:!shadow-none [&_button]:!ring-0 [&_button>svg]:!hidden [&_button>span]:!whitespace-normal'

export const heroInput =
  'h-11 w-full bg-transparent text-[24px] font-extrabold text-neutral-900 placeholder:text-[18px] placeholder:font-medium placeholder:text-neutral-400 focus:outline-none'

/** Base grid; add the `lg:grid-cols-[...]` template per form. */
export const heroGrid =
  'grid grid-cols-2 items-stretch gap-2.5 lg:gap-0 lg:rounded-xl lg:border lg:border-neutral-200 lg:bg-white'

export function renderHeroDate(emptyTitle = 'Select date', emptySub = 'Pick your travel day') {
  return function HeroDateValue(d: Date | null) {
    if (!d) {
      return (
        <span className="block">
          <span className="block text-[20px] font-medium text-neutral-400">{emptyTitle}</span>
          <span className="block text-[13px] font-normal text-neutral-400">{emptySub}</span>
        </span>
      )
    }
    return (
      <span className="block text-neutral-900">
        <span className="flex items-baseline gap-1.5">
          <span className="text-[34px] font-extrabold leading-none">{d.getDate()}</span>
          <span className="text-[18px] font-medium">
            {MONTHS[d.getMonth()]}&apos;{String(d.getFullYear()).slice(2)}
          </span>
        </span>
        <span className="mt-1 block text-[14px] font-normal text-neutral-600">{WEEKDAYS[d.getDay()]}</span>
      </span>
    )
  }
}

export function HeroTopRow({ left, right }: { left?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-3 flex min-h-[34px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <div>{left}</div>
      {right && <div className="hidden rounded-full bg-white/85 px-3.5 py-1.5 text-[14px] font-semibold text-neutral-800 backdrop-blur-sm md:block">{right}</div>}
    </div>
  )
}

export function HeroSwapButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[var(--green-2)] shadow-sm transition-colors hover:bg-neutral-50 lg:-left-[18px] lg:right-auto lg:top-1/2 lg:-translate-y-1/2"
    >
      <ArrowRightLeft size={15} />
    </button>
  )
}

/** Green pill that straddles the bottom edge of the card. */
export function HeroSearchButton() {
  return (
    <div className="relative mt-4 h-6">
      <button
        type="submit"
        className="absolute left-1/2 top-0 flex h-12 w-[min(12rem,calc(100%-2rem))] -translate-x-1/2 items-center justify-center gap-2 rounded-full bg-[var(--green-dark)] px-12 text-[16px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-10px_rgba(6,59,36,0.8)] ring-4 ring-white transition-all hover:bg-[var(--green-2)] focus-visible:outline-none focus-visible:ring-[var(--yellow)] sm:w-auto sm:min-w-[260px]"
      >
        <Search size={19} aria-hidden="true" />
        Search
      </button>
    </div>
  )
}