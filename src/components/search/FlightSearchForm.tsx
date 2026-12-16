'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  ArrowRightLeft,
  Search,
  User,
  GraduationCap,
  ShieldCheck,
  Users,
  BriefcaseMedical,
  FileText,
  MapPin,
  Info,
} from 'lucide-react'
import { DatePicker } from '@/components/ui/DatePicker'
import { buildSearchUrl } from '@/lib/searchParams'
import { trackAnalyticsEvent } from '@/lib/analytics'

/**
 * FlightSearchForm
 * ------------------------------------------------------------
 * BUG FIX: the field row used `md:flex-row`, which switches to a
 * single row based on VIEWPORT width, not the width of whatever
 * container the form actually renders inside. That's fine in the
 * hero (a ~1100px-wide widget on a desktop viewport), but inside
 * <FlightModifySearch>'s Modal the available width is much
 * narrower while the viewport is still "desktop" — so all six
 * fields still tried to force themselves into one row and got
 * crushed: labels ran into each other ("DEPARTURERETURN"),
 * placeholders truncated ("Sele date"), and the two swap buttons
 * (one hidden/shown per viewport breakpoint) both existed in the
 * DOM and could visually collide.
 *
 * Fixed by switching to `flex-wrap` with a `min-w` per field
 * instead of a viewport breakpoint: this responds to the actual
 * rendered width of the immediate container, so it stays one row
 * in the wide hero widget and wraps cleanly to two rows inside
 * the narrower modal — no crushing, no breakpoint mismatch.
 * Also collapsed the two duplicate (mobile/desktop) swap buttons
 * into a single one that's just a normal item in the flex flow.
 */

// Special-fare chips shown in the hero card (visual selection only —
// edit the copy here, or wire `fare` into the search URL when the API supports it).
const SPECIAL_FARES = [
  { id: 'regular', title: 'Regular', sub: 'Regular fares', icon: Plane },
  { id: 'student', title: 'Student', sub: 'Extra discounts', icon: GraduationCap },
  { id: 'armed', title: 'Armed Forces', sub: 'Up to ₹600 off', icon: ShieldCheck },
  { id: 'senior', title: 'Senior Citizen', sub: 'Up to ₹600 off', icon: Users },
  { id: 'doctor', title: 'Doctor and Nurses', sub: 'Up to ₹600 off', icon: BriefcaseMedical },
  { id: 'gst', title: 'Have a GST number?', sub: 'Assured GST invoice', icon: FileText, badge: 'NEW' },
] as const

const TRAVELLER_OPTIONS = [
  { value: '1-economy', travellers: '1 Traveller', cls: 'Economy' },
  { value: '2-economy', travellers: '2 Travellers', cls: 'Economy' },
  { value: '1-business', travellers: '1 Traveller', cls: 'Business' },
  { value: '2-business', travellers: '2 Travellers', cls: 'Business' },
]

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * variant="hero" → full MakeMyTrip-style home card (3 trip types, special
 * fares, quick tools, search button straddling the card's bottom edge).
 * default        → compact form used on /flights and in Modify Search.
 */
export interface FlightSearchInitialValues {
  from?: string
  to?: string
  departureDate?: string
  returnDate?: string
}

/**
 * variant="bar" → single-row search bar for the results page (search button inline).
 * initialValues pre-fill the form from the current URL; remount with a `key` when they change.
 */
export function FlightSearchForm({
  variant = 'default',
  initialValues,
}: {
  variant?: 'hero' | 'default' | 'bar'
  initialValues?: FlightSearchInitialValues
}) {
  const hero = variant === 'hero'
  const bar = variant === 'bar'
  const router = useRouter()
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip'>(
    initialValues?.departureDate && !initialValues.returnDate ? 'oneway' : 'roundtrip'
  )
  const [fromCity, setFromCity] = useState(initialValues?.from ?? '')
  const [toCity, setToCity] = useState(initialValues?.to ?? '')
  const [departureDate, setDepartureDate] = useState(initialValues?.departureDate ?? '')
  const [returnDate, setReturnDate] = useState(initialValues?.returnDate ?? '')
  const [travel, setTravel] = useState('1-economy')
  const [fare, setFare] = useState<string>('regular')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()

    if (!departureDate) {
      alert('Please select a departure date.')
      return
    }

    if (tripType === 'roundtrip' && !returnDate) {
      alert('Please select a return date.')
      return
    }

    if (fromCity && toCity && fromCity.trim().toLowerCase() === toCity.trim().toLowerCase()) {
      alert("Origin and destination cannot be the same.")
      return
    }

    if (tripType === 'roundtrip') {
      if (departureDate && returnDate && new Date(returnDate) < new Date(departureDate)) {
        alert("Return date cannot be before departure date.")
        return
      }
    }

    const params = new URLSearchParams()
    if (fromCity) params.set('from', fromCity)
    if (toCity) params.set('to', toCity)
    if (departureDate) params.set('departureDate', departureDate)
    if (tripType === 'roundtrip' && returnDate) params.set('returnDate', returnDate)

    trackAnalyticsEvent('flight_search')
    router.push(`/flights?${params.toString()}`)
  }

  const today = new Date().toLocaleDateString('en-CA')

  const swapCities = () => {
    setFromCity(toCity)
    setToCity(fromCity)
  }

  const travelOpt = TRAVELLER_OPTIONS.find((o) => o.value === travel) ?? TRAVELLER_OPTIONS[0]

  // ---- shared styling -------------------------------------------------
  const fieldLabelClass = 'mb-0.5 flex items-center justify-between text-[12.5px] font-medium text-neutral-500'
  const fieldBoxClass = `min-w-0 rounded-xl border border-neutral-200 px-3 transition-colors sm:px-4 hover:bg-[#f2f8f4] focus-within:bg-[#f2f8f4] lg:rounded-none lg:border-0 lg:border-r lg:border-neutral-200 lg:last:border-r-0 ${
    hero ? 'py-3.5' : bar ? 'py-1.5' : 'py-2.5'
  }`
  const cityInputClass = `w-full bg-transparent font-bold text-neutral-900 placeholder:font-medium placeholder:text-neutral-400 focus:outline-none ${
    hero ? 'h-9 text-base placeholder:text-base sm:text-[22px] sm:placeholder:text-[18px]' : bar ? 'h-7 text-[15px] placeholder:text-[14px]' : 'h-9 text-[17px] placeholder:text-[15px]'
  }`
  const dateSkin =
    (bar ? '[&_button]:!min-h-[1.75rem] ' : '[&_button]:!min-h-[2.5rem] ') + '[&_button]:!h-auto [&_button]:!items-start [&_button]:!rounded-none [&_button]:!border-0 [&_button]:!bg-transparent [&_button]:!px-0 [&_button]:!py-0 [&_button]:!shadow-none [&_button]:!ring-0 [&_button>svg]:!mt-1 [&_button>span]:!whitespace-normal [&_button:disabled]:!opacity-100'

  const renderDate = (emptyTitle: string, emptySub: string) =>
    function DateValue(d: Date | null) {
      if (!d) {
        return (
          <span className="block">
            <span className="block text-[17px] font-medium text-neutral-400">{emptyTitle}</span>
            <span className="hidden text-[12px] font-normal text-neutral-400 sm:block">{emptySub}</span>
          </span>
        )
      }
      return (
        <span className="block text-neutral-900">
          <span className="flex items-baseline gap-1.5">
            <span className="text-[28px] font-extrabold leading-none">{d.getDate()}</span>
            <span className="text-[16px] font-bold">
              {MONTHS[d.getMonth()]}&apos;{String(d.getFullYear()).slice(2)}
            </span>
          </span>
          <span className="mt-1 block text-[13px] font-normal text-neutral-600">{WEEKDAYS[d.getDay()]}</span>
        </span>
      )
    }

  return (
    <form onSubmit={handleSearch} className="w-full">
      {/* Trip type + right-hand info */}
      <div className={`${bar ? 'mb-1.5' : 'mb-3'} flex flex-wrap items-center justify-between gap-x-6 gap-y-2`}>
        <div role="radiogroup" aria-label="Trip type" className="flex items-center gap-5">
          {([
            { id: 'oneway', label: 'One Way', disabled: false },
            { id: 'roundtrip', label: 'Round Trip', disabled: false },
            ...(hero ? [{ id: 'multicity', label: 'Multi City', disabled: true }] : []),
          ] as { id: string; label: string; disabled: boolean }[]).map((opt) => {
            const checked = tripType === opt.id
            return (
              <label
                key={opt.id}
                title={opt.disabled ? 'Coming soon' : undefined}
                className={`flex items-center gap-2 text-[14px] font-semibold transition-colors ${
                  opt.disabled
                    ? 'cursor-not-allowed text-neutral-400'
                    : checked
                      ? 'cursor-pointer text-neutral-900'
                      : 'cursor-pointer text-neutral-500 hover:text-neutral-800'
                }`}
              >
                <input
                  type="radio"
                  name="tripType"
                  value={opt.id}
                  checked={checked}
                  disabled={opt.disabled}
                  onChange={() => setTripType(opt.id as 'oneway' | 'roundtrip')}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-[20px] w-[20px] items-center justify-center rounded-full border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--yellow)] ${
                    checked ? 'border-[var(--green-2)]' : 'border-neutral-300'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full bg-[var(--green-2)] transition-transform ${
                      checked ? 'scale-100' : 'scale-0'
                    }`}
                  />
                </span>
                {opt.label}
              </label>
            )
          })}
        </div>
        <div className={`hidden items-center gap-4 ${bar ? '' : 'md:flex'}`}>
          <span className="text-[14px] font-medium text-neutral-700">Book Domestic &amp; International Flights</span>
          {hero && (
            <Link
              href="/cabs"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#fdf0d5] px-3 py-1.5 text-[13px] font-bold text-neutral-900 transition-colors hover:bg-[#fbe6b8]"
            >
              Flight + Cab connection :
              <span className="text-[12px] font-normal text-neutral-700">Reach anywhere in India</span>
              <Info size={13} className="text-neutral-500" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Fields: one bordered group on desktop, separate boxes on mobile */}
      <div className={`grid grid-cols-2 items-stretch gap-2.5 max-[374px]:grid-cols-1 ${bar ? 'lg:grid-cols-[1.25fr_1.25fr_1fr_1fr_1fr_auto]' : 'lg:grid-cols-[1.25fr_1.25fr_1fr_1fr_1fr]'} lg:gap-0 lg:rounded-xl lg:border lg:border-neutral-200 lg:bg-white`}>
        {/* FROM */}
        <div className={`${fieldBoxClass} max-sm:col-span-1`}>
          <label className={fieldLabelClass}>From</label>
          <div className="relative flex items-center gap-2 sm:gap-3">
            <PlaneTakeoff size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input
              type="text"
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              placeholder="Departure City"
              required
              className={cityInputClass}
            />
          </div>
        </div>

        {/* TO */}
        <div className={`relative ${fieldBoxClass}`}>
          <button
            type="button"
            onClick={swapCities}
            className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[var(--green-2)] shadow-sm transition-colors hover:bg-neutral-50 lg:-left-[18px] lg:right-auto lg:top-1/2 lg:-translate-y-1/2"
            aria-label="Swap cities"
          >
            <ArrowRightLeft size={15} />
          </button>
          <label className={`${fieldLabelClass} lg:pl-5`}>To</label>
          <div className="relative flex items-center gap-2 sm:gap-3 lg:pl-5">
            <PlaneLanding size={20} className="shrink-0 text-neutral-500" aria-hidden="true" />
            <input
              type="text"
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              placeholder="Arrival City"
              required
              className={cityInputClass}
            />
          </div>
        </div>

        {/* DEPARTURE */}
        <div className={`${fieldBoxClass} ${dateSkin}`}>
          <label className={fieldLabelClass}>
            Departure <ChevronDown size={14} className="text-neutral-500" />
          </label>
          <DatePicker
            value={departureDate}
            onChange={setDepartureDate}
            placeholder="Select date"
            minDate={today}
            required
            renderValue={hero ? renderDate('Select date', 'Pick your travel day') : undefined}
          />
        </div>

        {/* RETURN */}
        <div className={`${fieldBoxClass} ${dateSkin} ${tripType === 'oneway' ? 'bg-neutral-50/70' : ''}`}>
          <label className={fieldLabelClass}>
            Return <ChevronDown size={14} className="text-neutral-500" />
          </label>
          <DatePicker
            value={returnDate}
            onChange={setReturnDate}
            placeholder="Add return date"
            minDate={departureDate || today}
            disabled={tripType === 'oneway'}
            required={tripType === 'roundtrip'}
            renderValue={hero ? renderDate('Add return date', 'Save more on round trips') : undefined}
          />
        </div>

        {/* TRAVELLERS & CLASS */}
        <div className={`${fieldBoxClass} relative max-sm:col-span-2 max-[374px]:col-span-1`}>
          <label className={fieldLabelClass}>
            Travellers &amp; Class <ChevronDown size={14} className="text-neutral-500" />
          </label>
          <div className="flex items-start gap-2.5">
            <User size={18} className="mt-1 shrink-0 text-neutral-500" aria-hidden="true" />
            <div>
              <div className={`${bar ? 'text-[16px]' : 'text-[22px]'} font-extrabold leading-tight text-neutral-900`}>{travelOpt.travellers}</div>
              <div className="text-[13px] text-neutral-600">{travelOpt.cls}</div>
            </div>
          </div>
          {/* native select layered on top keeps keyboard/mobile behaviour */}
          <select
            value={travel}
            onChange={(e) => setTravel(e.target.value)}
            aria-label="Travellers and class"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            {TRAVELLER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.travellers}, {o.cls}
              </option>
            ))}
          </select>
        </div>

        {bar && (
          <button
            type="submit"
            className="col-span-2 flex min-h-11 max-[374px]:col-span-1 items-center justify-center gap-2 rounded-md px-4 text-sm font-extrabold uppercase tracking-wide text-[var(--green-dark)] transition-colors hover:text-[var(--green-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2 lg:col-span-1 lg:m-1 lg:self-center lg:rounded-lg"
          >
            <Search size={18} aria-hidden="true" />
            Update search
          </button>
        )}
      </div>

      {hero && (
        <>
          {/* Special fares */}
          <div className="mt-5 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-4">
            <div className="shrink-0 text-[14px] font-bold leading-tight text-neutral-900 lg:w-[104px]">
              Select a<br className="max-lg:hidden" /> special fare
            </div>
            <div
              role="radiogroup"
              aria-label="Special fare"
              className="hide-scrollbar flex min-w-0 flex-1 gap-2.5 overflow-x-auto pt-2 lg:grid lg:grid-cols-6 lg:overflow-visible"
            >
              {SPECIAL_FARES.map((f) => {
                const Icon = f.icon
                const selected = fare === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setFare(f.id)}
                    className={`relative flex min-w-[150px] shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors lg:min-w-0 ${
                      selected
                        ? 'border-[var(--green-2)] bg-[#e6f6ec]'
                        : 'border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50'
                    }`}
                  >
                    {'badge' in f && (
                      <span className="absolute -top-2 right-2 rounded-full bg-red-500 px-1.5 py-px text-[9px] font-extrabold tracking-wide text-white">
                        {f.badge}
                      </span>
                    )}
                    <Icon size={22} strokeWidth={1.7} className="shrink-0 text-neutral-700" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-bold leading-tight text-neutral-900">{f.title}</span>
                      <span className="block truncate text-[11.5px] leading-tight text-neutral-500">{f.sub}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Quick tools */}
          <div className="mt-3 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-4">
            <div className="shrink-0 text-[14px] font-bold leading-tight text-neutral-900 lg:w-[104px]">
              Quick<br className="max-lg:hidden" /> Tools
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-neutral-900 transition-colors hover:bg-neutral-50"
              >
                <Plane size={20} strokeWidth={1.7} aria-hidden="true" /> Flight Status
              </button>
              <button
                type="button"
                className="relative flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-neutral-900 transition-colors hover:bg-neutral-50"
              >
                <span className="absolute -top-2 right-2 rounded-full bg-[#e9defa] px-1.5 py-px text-[9px] font-extrabold tracking-wide text-[#6b3fc4]">
                  BETA
                </span>
                <MapPin size={20} strokeWidth={1.7} aria-hidden="true" /> Fast Track Immigration
              </button>
            </div>
          </div>
        </>
      )}

      {/* Search — centered pill. In the hero card it straddles the bottom edge. */}
      {!bar && <div className={hero ? 'relative mt-4 h-6' : 'mt-5 flex justify-center'}>
        <button
          type="submit"
          className={`flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--green-dark)] px-12 text-[16px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-10px_rgba(6,59,36,0.8)] ring-4 ring-white transition-all hover:bg-[var(--green-2)] focus-visible:outline-none focus-visible:ring-[var(--yellow)] ${
            hero
              ? 'absolute left-1/2 top-0 w-[min(12rem,calc(100%-2rem))] -translate-x-1/2 sm:w-auto sm:min-w-[260px]'
              : 'w-full sm:w-auto sm:min-w-[240px]'
          }`}
        >
          <Search size={19} aria-hidden="true" />
          Search
        </button>
      </div>}
    </form>
  )
}

function ChevronDown({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}