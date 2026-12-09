'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, Calendar, ArrowRightLeft, ArrowRight, Check } from 'lucide-react'
import { DatePicker } from '@/components/ui/DatePicker'
import {
  heroLabel, heroCell, heroDateSkin, heroInput, heroGrid,
  renderHeroDate, HeroTopRow, HeroSwapButton, HeroSearchButton,
} from './heroSearch'
import { Input, Button, Select } from '@/components/ui'
import { buildSearchUrl } from '@/lib/searchParams'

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

export function TrainSearchForm({ variant = 'default' }: { variant?: 'hero' | 'default' }) {
  return variant === 'hero' ? <TrainHeroForm /> : <TrainDefaultForm />
}