'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, ArrowRight, Search, Check, ChevronDown, Users, Building2, Globe2, Home } from 'lucide-react'
import { Input, Button, Select } from '@/components/ui'
import { DatePicker } from '@/components/ui/DatePicker'
import type { HotelSearchParams } from '@/types/hotels'
import {
  HOTEL_SEARCH_LIMITS,
  buildHotelSearchUrl,
  normalizeHotelSearchParams,
  validateHotelSearch,
} from '@/lib/hotelUtils'
import { trackAnalyticsEvent } from '@/lib/analytics'

/**
 * HotelSearchForm
 * ------------------------------------------------------------
 * BUG FIX (same root cause as FlightSearchForm): the field row
 * used `md:flex-row` / `md:basis-0`, which switches to a single
 * row based on VIEWPORT width. Inside <Modal> (Modify Hotel
 * Search) the container is much narrower than the viewport, so
 * Destination/Check-In/Check-Out/Rooms/Adults/Children all tried
 * to squeeze into one row and overlapped ("Check-InCheck-Out
 * Destination" rendering on top of itself).
 *
 * Switched to `flex-wrap` with a `min-w` per field instead of a
 * viewport breakpoint, matching the fix already applied to
 * FlightSearchForm — this responds to the actual rendered width
 * of the immediate container (hero widget vs. modal), not the
 * viewport, so it wraps cleanly instead of overlapping.
 */

const ROOM_OPTIONS = Array.from(
  { length: HOTEL_SEARCH_LIMITS.maxRooms - HOTEL_SEARCH_LIMITS.minRooms + 1 },
  (_, index) => HOTEL_SEARCH_LIMITS.minRooms + index
)
const ADULT_OPTIONS = Array.from(
  { length: HOTEL_SEARCH_LIMITS.maxAdults - HOTEL_SEARCH_LIMITS.minAdults + 1 },
  (_, index) => HOTEL_SEARCH_LIMITS.minAdults + index
)
const CHILD_OPTIONS = Array.from(
  { length: HOTEL_SEARCH_LIMITS.maxChildren - HOTEL_SEARCH_LIMITS.minChildren + 1 },
  (_, index) => HOTEL_SEARCH_LIMITS.minChildren + index
)

interface HotelSearchFormProps {
  defaults?: Partial<HotelSearchParams>
  onSuccess?: () => void
  /** "hero" = home card; "bar" = single-row bar for the results page; default = compact form (modals / pages) */
  variant?: 'hero' | 'default' | 'bar'
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function renderBarDate(placeholder: string) {
  return function BarDate(d: Date | null) {
    if (!d) return <span className="block text-[17px] font-medium text-neutral-400">{placeholder}</span>
    return (
      <span className="block text-neutral-900">
        <span className="flex items-baseline gap-1.5">
          <span className="text-[26px] font-extrabold leading-none">{d.getDate()}</span>
          <span className="text-[15px] font-bold">{MONTHS[d.getMonth()]}&apos;{String(d.getFullYear()).slice(2)}</span>
        </span>
        <span className="mt-1 block text-[13px] font-normal text-neutral-600">{WEEKDAYS[d.getDay()]}</span>
      </span>
    )
  }
}

function renderHotelDate(d: Date | null) {
  if (!d) {
    return (
      <span className="block">
        <span className="block text-[20px] font-medium text-neutral-400">Select date</span>
        <span className="block text-[13px] font-normal text-neutral-400">Pick your stay dates</span>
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

export function HotelSearchForm({ defaults, onSuccess, variant = 'default' }: HotelSearchFormProps) {
  const hero = variant === 'hero'
  const bar = variant === 'bar'
  const router = useRouter()
  const [rooms, setRooms] = useState(String(defaults?.rooms ?? 1))
  const [adults, setAdults] = useState(String(defaults?.adults ?? 2))
  const [children, setChildren] = useState(String(defaults?.children ?? 0))
  const [guestsOpen, setGuestsOpen] = useState(false)
  const guestsRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!guestsOpen) return
    const close = (e: MouseEvent) => {
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) setGuestsOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [guestsOpen])
  const [checkIn, setCheckIn] = useState(defaults?.checkIn ?? '')
  const [checkOut, setCheckOut] = useState(defaults?.checkOut ?? '')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)

    const params = normalizeHotelSearchParams({
      destination: String(formData.get('destination') || ''),
      checkIn,
      checkOut,
      rooms: String(formData.get('rooms') || '1'),
      adults: String(formData.get('adults') || '2'),
      children: String(formData.get('children') || '0'),
    })

    const error = validateHotelSearch(params)
    if (error) {
      alert(error)
      return
    }

    trackAnalyticsEvent('hotel_search')
    router.push(buildHotelSearchUrl(params))
    onSuccess?.()
  }

  const today = new Date().toLocaleDateString('en-CA')

  if (bar) {
    const label = 'mb-0.5 block text-[12.5px] font-medium text-neutral-500'
    const cell =
      'min-w-0 rounded-xl border border-neutral-200 px-3 py-1.5 transition-colors hover:bg-[#f2f8f4] focus-within:bg-[#f2f8f4] lg:rounded-none lg:border-0 lg:border-r lg:border-neutral-200'
    const dateSkin =
      '[&_button]:!h-auto [&_button]:!min-h-[3.25rem] [&_button]:!items-start [&_button]:!rounded-none [&_button]:!border-0 [&_button]:!bg-transparent [&_button]:!px-0 [&_button]:!py-0 [&_button]:!shadow-none [&_button]:!ring-0 [&_button>svg]:!hidden [&_button>span]:!whitespace-normal'
    const selectClass =
      'h-10 w-24 rounded-lg border border-neutral-200 bg-white px-2 text-sm font-semibold text-neutral-900 focus:border-[var(--green-2)] focus:outline-none'

    return (
      <form onSubmit={handleSearch} className="w-full">
        <div className="grid grid-cols-2 items-stretch gap-2.5 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr_auto] lg:gap-0 lg:rounded-xl lg:border lg:border-neutral-200 lg:bg-white">
          <div className={`${cell} col-span-2 lg:col-span-1`}>
            <label htmlFor="hotel-destination" className={label}>City, property or location</label>
            <div className="flex items-center gap-3">
              <MapPin size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
              <input
                id="hotel-destination"
                name="destination"
                type="text"
                defaultValue={defaults?.destination ?? ''}
                placeholder="Where do you want to stay?"
                required
                className="h-9 w-full bg-transparent text-[18px] font-bold text-neutral-900 placeholder:text-[15px] placeholder:font-medium placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
          </div>

          <div className={`${cell} ${dateSkin}`}>
            <span className={label}>Check-in</span>
            <DatePicker value={checkIn} onChange={setCheckIn} placeholder="Select date" minDate={today} required renderValue={renderBarDate('Select date')} />
          </div>

          <div className={`${cell} ${dateSkin}`}>
            <span className={label}>Check-out</span>
            <DatePicker value={checkOut} onChange={setCheckOut} placeholder="Select date" minDate={checkIn || today} required renderValue={renderBarDate('Select date')} />
          </div>

          <div ref={guestsRef} className={`${cell} relative col-span-2 lg:col-span-1`}>
            <input type="hidden" name="rooms" value={rooms} />
            <input type="hidden" name="adults" value={adults} />
            <input type="hidden" name="children" value={children} />
            <button type="button" onClick={() => setGuestsOpen((o) => !o)} aria-expanded={guestsOpen} className="block w-full text-left focus-visible:outline-none">
              <span className={label}>Rooms &amp; guests</span>
              <span className="flex items-center gap-2 text-[18px] font-extrabold text-neutral-900">
                <Users size={18} className="text-neutral-500" aria-hidden="true" />
                {rooms} {Number(rooms) === 1 ? 'room' : 'rooms'}, {Number(adults) + Number(children)} {Number(adults) + Number(children) === 1 ? 'guest' : 'guests'}
              </span>
              <span className="block text-[13px] text-neutral-600">
                {adults} {Number(adults) === 1 ? 'adult' : 'adults'}{Number(children) > 0 ? `, ${children} ${Number(children) === 1 ? 'child' : 'children'}` : ''}
              </span>
            </button>
            {guestsOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-[280px] rounded-xl border border-neutral-200 bg-white p-4 shadow-xl">
                {[
                  { label: 'Rooms', value: rooms, set: setRooms, opts: ROOM_OPTIONS },
                  { label: 'Adults', value: adults, set: setAdults, opts: ADULT_OPTIONS },
                  { label: 'Children', value: children, set: setChildren, opts: CHILD_OPTIONS },
                ].map((row) => (
                  <label key={row.label} className="mb-3 flex items-center justify-between text-sm font-semibold text-neutral-800">
                    {row.label}
                    <select value={row.value} onChange={(e) => row.set(e.target.value)} className={selectClass}>
                      {row.opts.map((count) => (
                        <option key={count} value={String(count)}>{count}</option>
                      ))}
                    </select>
                  </label>
                ))}
                <button type="button" onClick={() => setGuestsOpen(false)} className="mt-1 w-full rounded-full bg-[var(--green-dark)] py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--green-2)]">
                  Apply
                </button>
              </div>
            )}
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

  if (hero) {
    const fieldLabel = 'mb-1 flex items-center gap-1 text-[13px] font-medium text-neutral-500'
    const cell =
      'min-w-0 rounded-xl border border-neutral-200 px-5 py-4 transition-colors hover:bg-[#f2f8f4] focus-within:bg-[#f2f8f4] lg:rounded-none lg:border-0 lg:border-r lg:border-neutral-200 lg:last:border-r-0'
    const dateSkin =
      '[&_button]:!h-auto [&_button]:!min-h-[4.25rem] [&_button]:!items-start [&_button]:!rounded-none [&_button]:!border-0 [&_button]:!bg-transparent [&_button]:!px-0 [&_button]:!py-0 [&_button]:!shadow-none [&_button]:!ring-0 [&_button>svg]:!hidden [&_button>span]:!whitespace-normal'
    const selectClass =
      'h-10 w-24 rounded-lg border border-neutral-200 bg-white px-2 text-sm font-semibold text-neutral-900 focus:border-[var(--green-2)] focus:outline-none'
    const bigNum = 'text-[34px] font-extrabold leading-none text-neutral-900'

    return (
      <form onSubmit={handleSearch} className="w-full">
        <div className="mb-3 flex flex-col items-start gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f6ec] px-3.5 py-1.5 text-[14px] font-bold text-neutral-900">
            <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--green-2)] text-white">
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
            Upto {HOTEL_SEARCH_LIMITS.maxRooms} Rooms
          </span>
          <div className="hidden flex-wrap items-center gap-2 md:flex" aria-label="Book Domestic hotels, International hotels and Homestays">
            <span className="text-[14px] font-semibold text-neutral-500">Book</span>
            {[
              { label: 'Domestic hotels', Icon: Building2 },
              { label: 'International hotels', Icon: Globe2 },
              { label: 'Homestays', Icon: Home },
            ].map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--green-2)]/25 bg-white px-3 py-1.5 text-[13px] font-bold text-[var(--green-dark)] shadow-sm"
              >
                <Icon size={15} className="text-[var(--green-2)]" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-2.5 lg:grid-cols-[1.7fr_1fr_1fr_1.25fr] lg:gap-0 lg:rounded-xl lg:border lg:border-neutral-200 lg:bg-white">
          {/* DESTINATION */}
          <div className={`${cell} col-span-2 lg:col-span-1`}>
            <label htmlFor="hotel-destination" className={fieldLabel}>
              City, Property Name Or Location
            </label>
            <div className="flex items-center gap-3">
              <MapPin size={22} className="shrink-0 text-neutral-500" aria-hidden="true" />
              <input
                id="hotel-destination"
                name="destination"
                type="text"
                defaultValue={defaults?.destination ?? ''}
                placeholder="Where do you want to stay?"
                required
                className="h-11 w-full bg-transparent text-[26px] font-extrabold text-neutral-900 placeholder:text-[19px] placeholder:font-medium placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
          </div>

          {/* CHECK-IN */}
          <div className={`${cell} ${dateSkin}`}>
            <label className={fieldLabel}>
              Check-In <ChevronDown size={14} className="text-[var(--green-2)]" aria-hidden="true" />
            </label>
            <DatePicker
              value={checkIn}
              onChange={setCheckIn}
              placeholder="Select date"
              minDate={today}
              required
              renderValue={renderHotelDate}
            />
          </div>

          {/* CHECK-OUT */}
          <div className={`${cell} ${dateSkin}`}>
            <label className={fieldLabel}>
              Check-Out <ChevronDown size={14} className="text-[var(--green-2)]" aria-hidden="true" />
            </label>
            <DatePicker
              value={checkOut}
              onChange={setCheckOut}
              placeholder="Select date"
              minDate={checkIn || today}
              required
              renderValue={renderHotelDate}
            />
          </div>

          {/* ROOMS & GUESTS */}
          <div ref={guestsRef} className={`${cell} relative col-span-2 lg:col-span-1`}>
            <input type="hidden" name="rooms" value={rooms} />
            <input type="hidden" name="adults" value={adults} />
            <input type="hidden" name="children" value={children} />
            <button
              type="button"
              onClick={() => setGuestsOpen((o) => !o)}
              aria-expanded={guestsOpen}
              className="block w-full text-left focus-visible:outline-none"
            >
              <span className={fieldLabel}>
                Rooms &amp; Guests <ChevronDown size={14} className="text-[var(--green-2)]" aria-hidden="true" />
              </span>
              <span className="flex flex-wrap items-baseline gap-x-1.5 text-[18px] text-neutral-900">
                <span className={bigNum}>{rooms}</span> {Number(rooms) === 1 ? 'Room' : 'Rooms'}
                <span className={`${bigNum} ml-1`}>{adults}</span> {Number(adults) === 1 ? 'Adult' : 'Adults'}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[13px] text-neutral-600">
                <Users size={14} aria-hidden="true" />
                {Number(children) > 0 ? `${children} ${Number(children) === 1 ? 'Child' : 'Children'}` : 'No children'}
              </span>
            </button>

            {guestsOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-[280px] rounded-xl border border-neutral-200 bg-white p-4 shadow-xl">
                {[
                  { label: 'Rooms', value: rooms, set: setRooms, opts: ROOM_OPTIONS },
                  { label: 'Adults', value: adults, set: setAdults, opts: ADULT_OPTIONS },
                  { label: 'Children', value: children, set: setChildren, opts: CHILD_OPTIONS },
                ].map((row) => (
                  <label key={row.label} className="mb-3 flex items-center justify-between text-sm font-semibold text-neutral-800">
                    {row.label}
                    <select value={row.value} onChange={(e) => row.set(e.target.value)} className={selectClass}>
                      {row.opts.map((count) => (
                        <option key={count} value={String(count)}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
                <button
                  type="button"
                  onClick={() => setGuestsOpen(false)}
                  className="mt-1 w-full rounded-full bg-[var(--green-dark)] py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--green-2)]"
                >
                  Apply
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search — straddles the bottom edge of the card */}
        <div className="relative mt-4 h-6">
          <button
            type="submit"
            className="absolute left-1/2 top-0 flex h-12 w-[min(12rem,calc(100%-2rem))] -translate-x-1/2 items-center justify-center gap-2 rounded-full bg-[var(--green-dark)] px-12 text-[16px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-10px_rgba(6,59,36,0.8)] ring-4 ring-white transition-all hover:bg-[var(--green-2)] focus-visible:outline-none focus-visible:ring-[var(--yellow)] sm:w-auto sm:min-w-[260px]"
          >
            <Search size={19} aria-hidden="true" />
            Search
          </button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-[2] basis-full sm:min-w-[180px] sm:basis-[220px]">
          <Input
            name="destination"
            label="Destination"
            placeholder="City, Hotel, or Landmark"
            leadingIcon={<MapPin size={16} />}
            defaultValue={defaults?.destination ?? ''}
            required
          />
        </div>

        <div className="min-w-0 flex-1 basis-full sm:min-w-[140px] sm:basis-[140px]">
          <DatePicker
            label="Check-In"
            value={checkIn}
            onChange={setCheckIn}
            placeholder="Select date"
            minDate={today}
            required
          />
        </div>

        <div className="min-w-0 flex-1 basis-full sm:min-w-[140px] sm:basis-[140px]">
          <DatePicker
            label="Check-Out"
            value={checkOut}
            onChange={setCheckOut}
            placeholder="Select date"
            minDate={checkIn || today}
            required
          />
        </div>

        <div className="w-full shrink-0 sm:w-[92px]">
          <Select name="rooms" label="Rooms" defaultValue={String(defaults?.rooms ?? 1)}>
            {ROOM_OPTIONS.map((count) => (
              <option key={count} value={String(count)}>
                {count}
              </option>
            ))}
          </Select>
        </div>

        <div className="w-full shrink-0 sm:w-[92px]">
          <Select name="adults" label="Adults" defaultValue={String(defaults?.adults ?? 2)}>
            {ADULT_OPTIONS.map((count) => (
              <option key={count} value={String(count)}>
                {count}
              </option>
            ))}
          </Select>
        </div>

        <div className="w-full shrink-0 sm:w-[92px]">
          <Select name="children" label="Children" defaultValue={String(defaults?.children ?? 0)}>
            {CHILD_OPTIONS.map((count) => (
              <option key={count} value={String(count)}>
                {count}
              </option>
            ))}
          </Select>
        </div>

        <div className="shrink-0">
          <Button
            type="submit"
            size="lg"
            icon={<ArrowRight size={16} />}
            iconPosition="right"
            className="w-full px-5 sm:w-auto"
          >
            Search Hotels
          </Button>
        </div>
      </div>
    </form>
  )
}