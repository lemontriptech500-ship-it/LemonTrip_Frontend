'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, Calendar, ArrowRight } from 'lucide-react'
import { Input, Button, Select } from '@/components/ui'
import { buildSearchUrl } from '@/lib/searchParams'
import { heroLabel, heroCell, heroInput, heroGrid, HeroTopRow, HeroSearchButton } from './heroSearch'
import { trackAnalyticsEvent } from '@/lib/analytics'

/**
 * PackageSearchForm
 * ------------------------------------------------------------
 * Same pass as the other forms: dark box wrapper removed,
 * `theme="dark-green"` dropped, submit button gets a trailing
 * arrow to match "Explore Packages →".
 */

function PackageDefaultForm() {
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const url = buildSearchUrl('/packages', formData)
    trackAnalyticsEvent('package_search')
    router.push(url)
  }

  return (
    <form onSubmit={handleSearch} className="flex w-full flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-3">
      <div className="grid min-w-0 grid-cols-1 items-end gap-4 md:grid-cols-3">
        <Input
          name="destination"
          label="Destination"
          placeholder="Where do you want to go?"
          leadingIcon={<MapPin size={16} />}
          required
        />

        <Input
          name="travelMonth"
          type="month"
          label="Travel Month"
          leadingIcon={<Calendar size={16} />}
          required
        />

        <Select name="travellers" label="Travellers" defaultValue="2">
          <option value="1">1 Traveller</option>
          <option value="2">2 Travellers</option>
          <option value="3">3 Travellers</option>
          <option value="4+">4+ Travellers</option>
        </Select>
      </div>

      <div className="flex justify-end">
        <Button type="submit" size="lg" icon={<ArrowRight size={16} />} iconPosition="right" className="w-full px-5 md:w-auto">
          Explore Packages
        </Button>
      </div>
    </form>
  )
}

const TRAVELLER_LABELS: Record<string, { big: string; sub: string }> = {
  '1': { big: '1', sub: 'Traveller' },
  '2': { big: '2', sub: 'Travellers' },
  '3': { big: '3', sub: 'Travellers' },
  '4+': { big: '4+', sub: 'Travellers' },
}

/** MakeMyTrip-style home card version. */
function PackageHeroForm() {
  const router = useRouter()
  const [travellers, setTravellers] = useState('2')

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    trackAnalyticsEvent('package_search')
    router.push(buildSearchUrl('/packages', new FormData(e.currentTarget)))
  }

  return (
    <form onSubmit={handleSearch} className="w-full">
      <HeroTopRow right="Holiday Packages" />

      <div className={`${heroGrid} lg:grid-cols-[1.6fr_1fr_0.8fr]`}>
        <div className={`${heroCell} col-span-2 lg:col-span-1`}>
          <label htmlFor="pkg-destination" className={heroLabel}>To City/State/Country</label>
          <div className="flex items-center gap-3">
            <MapPin size={22} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input id="pkg-destination" name="destination" placeholder="Where do you want to go?" required className={heroInput} />
          </div>
        </div>

        <div className={heroCell}>
          <label htmlFor="pkg-month" className={heroLabel}>Travel Month</label>
          <div className="flex items-center gap-2">
            <Calendar size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input id="pkg-month" name="travelMonth" type="month" required className={`${heroInput} cursor-pointer text-[22px]`} />
          </div>
        </div>

        <div className={`${heroCell} relative`}>
          <label className={heroLabel}>Travellers</label>
          <div className="text-[34px] font-extrabold leading-none text-neutral-900">{TRAVELLER_LABELS[travellers].big}</div>
          <div className="mt-1 text-[14px] text-neutral-600">{TRAVELLER_LABELS[travellers].sub}</div>
          <select
            name="travellers"
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            aria-label="Travellers"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            <option value="1">1 Traveller</option>
            <option value="2">2 Travellers</option>
            <option value="3">3 Travellers</option>
            <option value="4+">4+ Travellers</option>
          </select>
        </div>
      </div>

      <HeroSearchButton />
    </form>
  )
}

export function PackageSearchForm({ variant = 'default' }: { variant?: 'hero' | 'default' }) {
  return variant === 'hero' ? <PackageHeroForm /> : <PackageDefaultForm />
}