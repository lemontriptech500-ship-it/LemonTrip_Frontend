'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, Calendar, ArrowRightLeft, ArrowRight, Check, Search } from 'lucide-react'
import { DatePicker } from '@/components/ui/DatePicker'
import {
  heroLabel, heroCell, heroDateSkin, heroInput, heroGrid,
  renderHeroDate, HeroTopRow, HeroSwapButton, HeroSearchButton,
} from './heroSearch'
import { Input, Button, Select } from '@/components/ui'
import { buildSearchUrl } from '@/lib/searchParams'
import { trackAnalyticsEvent } from '@/lib/analytics'

/**
 * TrainSearchForm
 * ------------------------------------------------------------
 * Same pass as BusSearchForm: dark box wrapper removed,
 * `theme="dark-green"` dropped from Input/Select, swap button
 * recolored to solid green for consistency with the other forms.
 */

function TrainDefaultForm() {
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const from = formData.get('from') as string
    const to = formData.get('to') as string

    if (from && to && from.trim().toLowerCase() === to.trim().toLowerCase()) {
      alert("Origin and destination cannot be the same.")
      return
    }

    const url = buildSearchUrl('/trains', formData)
    trackAnalyticsEvent('train_search')
    router.push(url)
  }

  return (
    <form onSubmit={handleSearch} className="flex w-full flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-3">
      <div className="relative grid min-w-0 grid-cols-1 items-end gap-4 md:grid-cols-4">
        <div className="relative grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2">
          <Input
            name="from"
            label="From"
            placeholder="Leaving from"
            leadingIcon={<MapPin size={16} />}
            required
          />

          <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 translate-y-1/4 md:flex">
            <button
              type="button"
              className="rounded-full bg-[var(--green)] p-2 text-white shadow-md transition-colors hover:bg-[var(--green-2)]"
              aria-label="Swap stations"
            >
              <ArrowRightLeft size={14} />
            </button>
          </div>

          <Input
            name="to"
            label="To"
            placeholder="Going to"
            leadingIcon={<MapPin size={16} />}
            required
          />
        </div>

        <Input
          name="journeyDate"
          type="date"
          min={new Date().toLocaleDateString('en-CA')}
          label="Journey Date"
          leadingIcon={<Calendar size={16} />}
          required
        />

        <Select name="travelClass" label="Travel Class" defaultValue="all">
          <option value="all">All Classes</option>
          <option value="first">First Class</option>
          <option value="second">Second Class</option>
          <option value="sleeper">Sleeper</option>
        </Select>
      </div>

      <div className="flex justify-end">
        <Button type="submit" size="lg" icon={<ArrowRight size={16} />} iconPosition="right" className="w-full px-5 md:w-auto">
          Search Trains
        </Button>
      </div>
    </form>
  )
}

const TRAIN_CLASSES: Record<string, { big: string; sub: string }> = {
  all: { big: 'ALL', sub: 'All Classes' },
  first: { big: '1ST', sub: 'First Class' },
  second: { big: '2ND', sub: 'Second Class' },
  sleeper: { big: 'SL', sub: 'Sleeper' },
}

/** MakeMyTrip-style home card version. */
function TrainHeroForm() {
  const router = useRouter()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [journeyDate, setJourneyDate] = useState('')
  const [travelClass, setTravelClass] = useState('all')
  const today = new Date().toLocaleDateString('en-CA')

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (from && to && from.trim().toLowerCase() === to.trim().toLowerCase()) {
      alert('Origin and destination cannot be the same.')
      return
    }
    if (!journeyDate) {
      alert('Please select a journey date.')
      return
    }
    trackAnalyticsEvent('train_search')
    router.push(buildSearchUrl('/trains', new FormData(e.currentTarget)))
  }

  return (
    <form onSubmit={handleSearch} className="w-full">
      <input type="hidden" name="journeyDate" value={journeyDate} />
      <HeroTopRow
        left={
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f6ec] px-3.5 py-1.5 text-[14px] font-bold text-neutral-900">
            <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--green-2)] text-white">
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
            Book Train Tickets
          </span>
        }
        right="Train Ticket Booking"
      />

      <div className={`${heroGrid} lg:grid-cols-[1.5fr_1.5fr_1fr_0.8fr]`}>
        <div className={heroCell}>
          <label htmlFor="train-from" className={heroLabel}>From</label>
          <div className="flex items-center gap-3">
            <MapPin size={22} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input id="train-from" name="from" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Leaving from" required className={heroInput} />
          </div>
        </div>

        <div className={`${heroCell} relative`}>
          <HeroSwapButton label="Swap stations" onClick={() => { setFrom(to); setTo(from) }} />
          <label htmlFor="train-to" className={`${heroLabel} lg:pl-5`}>To</label>
          <div className="flex items-center gap-3 lg:pl-5">
            <MapPin size={22} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input id="train-to" name="to" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Going to" required className={heroInput} />
          </div>
        </div>

        <div className={`${heroCell} ${heroDateSkin}`}>
          <label className={heroLabel}>Travel Date</label>
          <DatePicker value={journeyDate} onChange={setJourneyDate} minDate={today} placeholder="Select date" renderValue={renderHeroDate()} />
        </div>

        <div className={`${heroCell} relative col-span-2 lg:col-span-1`}>
          <label className={heroLabel}>Class</label>
          <div className="text-[34px] font-extrabold leading-none text-neutral-900">{TRAIN_CLASSES[travelClass].big}</div>
          <div className="mt-1 text-[14px] text-neutral-600">{TRAIN_CLASSES[travelClass].sub}</div>
          <select
            name="travelClass"
            value={travelClass}
            onChange={(e) => setTravelClass(e.target.value)}
            aria-label="Travel class"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            <option value="all">All Classes</option>
            <option value="first">First Class</option>
            <option value="second">Second Class</option>
            <option value="sleeper">Sleeper</option>
          </select>
        </div>
      </div>

      <HeroSearchButton />
    </form>
  )
}

export interface TrainSearchDefaults {
  from?: string
  to?: string
  journeyDate?: string
  travelClass?: string
}

/** Single-row bar for the results page. Pre-filled from `defaults`; remount with a `key` when they change. */
function TrainBarForm({ defaults }: { defaults?: TrainSearchDefaults }) {
  const router = useRouter()
  const [from, setFrom] = useState(defaults?.from ?? '')
  const [to, setTo] = useState(defaults?.to ?? '')
  const [journeyDate, setJourneyDate] = useState(defaults?.journeyDate ?? '')
  const [travelClass, setTravelClass] = useState(defaults?.travelClass && TRAIN_CLASSES[defaults.travelClass] ? defaults.travelClass : 'all')
  const today = new Date().toLocaleDateString('en-CA')

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (from && to && from.trim().toLowerCase() === to.trim().toLowerCase()) {
      alert('Origin and destination cannot be the same.')
      return
    }
    if (!journeyDate) {
      alert('Please select a journey date.')
      return
    }
    trackAnalyticsEvent('train_search')
    router.push(buildSearchUrl('/trains', new FormData(e.currentTarget)))
  }

  const label = 'mb-0.5 block text-[12.5px] font-medium text-neutral-500'
  const cell =
    'min-w-0 rounded-xl border border-neutral-200 px-3 py-1.5 transition-colors hover:bg-[#f2f8f4] focus-within:bg-[#f2f8f4] lg:rounded-none lg:border-0 lg:border-r lg:border-neutral-200'
  const input =
    'h-9 w-full bg-transparent text-[18px] font-bold text-neutral-900 placeholder:text-[15px] placeholder:font-medium placeholder:text-neutral-400 focus:outline-none'
  const dateSkin =
    '[&_button]:!h-auto [&_button]:!min-h-[3.25rem] [&_button]:!items-start [&_button]:!rounded-none [&_button]:!border-0 [&_button]:!bg-transparent [&_button]:!px-0 [&_button]:!py-0 [&_button]:!shadow-none [&_button]:!ring-0 [&_button>svg]:!hidden [&_button>span]:!whitespace-normal'

  return (
    <form onSubmit={handleSearch} className="w-full">
      <input type="hidden" name="journeyDate" value={journeyDate} />
      <div className="grid grid-cols-2 items-stretch gap-2.5 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr_auto] lg:gap-0 lg:rounded-xl lg:border lg:border-neutral-200 lg:bg-white">
        <div className={`${cell} col-span-2 lg:col-span-1`}>
          <label htmlFor="train-from" className={label}>From</label>
          <div className="flex items-center gap-3">
            <MapPin size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input id="train-from" name="from" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="Leaving from" required className={input} />
          </div>
        </div>

        <div className={`${cell} relative col-span-2 lg:col-span-1`}>
          <button
            type="button"
            onClick={() => { setFrom(to); setTo(from) }}
            aria-label="Swap stations"
            className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[var(--green-2)] shadow-sm transition-colors hover:bg-neutral-50 lg:-left-[18px] lg:right-auto lg:top-1/2 lg:-translate-y-1/2"
          >
            <ArrowRightLeft size={15} />
          </button>
          <label htmlFor="train-to" className={`${label} lg:pl-5`}>To</label>
          <div className="flex items-center gap-3 lg:pl-5">
            <MapPin size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input id="train-to" name="to" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Going to" required className={input} />
          </div>
        </div>

        <div className={`${cell} ${dateSkin}`}>
          <span className={label}>Journey date</span>
          <DatePicker
            value={journeyDate}
            onChange={setJourneyDate}
            minDate={today}
            placeholder="Select date"
            renderValue={(d: Date | null) =>
              d ? (
                <span className="block text-neutral-900">
                  <span className="block text-[18px] font-extrabold leading-tight">{d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })}</span>
                  <span className="mt-0.5 block text-[13px] font-normal text-neutral-600">{d.toLocaleDateString('en-GB', { weekday: 'long' })}</span>
                </span>
              ) : (
                <span className="block text-[17px] font-medium text-neutral-400">Select date</span>
              )
            }
          />
        </div>

        <div className={`${cell} relative`}>
          <span className={label}>Class</span>
          <div className="text-[18px] font-extrabold leading-tight text-neutral-900">{TRAIN_CLASSES[travelClass].sub}</div>
          <div className="text-[13px] text-neutral-600">Tap to change</div>
          <select
            name="travelClass"
            value={travelClass}
            onChange={(e) => setTravelClass(e.target.value)}
            aria-label="Travel class"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            <option value="all">All Classes</option>
            <option value="first">First Class</option>
            <option value="second">Second Class</option>
            <option value="sleeper">Sleeper</option>
          </select>
        </div>

        <button
          type="submit"
          className="col-span-2 flex min-h-[2.5rem] items-center justify-center gap-2 rounded-md px-4 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2 lg:col-span-1 lg:m-1 lg:self-center lg:rounded-lg"
        >
          <Search size={18} aria-hidden="true" />
          Update search
        </button>
      </div>
    </form>
  )
}

export function TrainSearchForm({
  variant = 'default',
  defaults,
}: {
  variant?: 'hero' | 'default' | 'bar'
  defaults?: TrainSearchDefaults
}) {
  if (variant === 'hero') return <TrainHeroForm />
  if (variant === 'bar') return <TrainBarForm defaults={defaults} />
  return <TrainDefaultForm />
}