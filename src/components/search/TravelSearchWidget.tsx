'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Plane,
  Building2,
  TrainFront,
  BusFront,
  CarFront,
  Palmtree,
  BookOpenCheck,
  MapPin,
  BadgePercent,
  BookOpenText,
  ConciergeBell,
  Headset,
  type LucideIcon,
} from 'lucide-react'
import { FlightSearchForm } from './FlightSearchForm'
import { HotelSearchForm } from './HotelSearchForm'
import { BusSearchForm } from './BusSearchForm'
import { TrainSearchForm } from './TrainSearchForm'
import { PackageSearchForm } from './PackageSearchForm'
import { VisaSearchForm } from './VisaSearchForm'
import { cn } from '@/lib/utils'

/**
 * TravelSearchWidget — MakeMyTrip-style hero search card.
 * ------------------------------------------------------------
 * The site's service navigation (Flights … Contact & Help) is now
 * attached to the top of this card instead of living in the header
 * (the header hides it on the home page).
 *
 *  - items with a search form (Flights, Hotels, Trains, Buses,
 *    Holidays, Visa) switch the form shown inside the card
 *  - the rest (Cabs, AI Trip Planner, Offers, Travel Stories,
 *    Services, Contact & Help) are normal links to their pages
 */

type NavItem =
  | { id: string; label: string; icon: LucideIcon; content: React.ReactNode }
  | { id: string; label: string; icon: LucideIcon; href: string }

const navItems: NavItem[] = [
  { id: 'flights', label: 'Flights', icon: Plane, content: <FlightSearchForm variant="hero" /> },
  { id: 'hotels', label: 'Hotels', icon: Building2, content: <HotelSearchForm variant="hero" /> },
  { id: 'trains', label: 'Trains', icon: TrainFront, content: <TrainSearchForm variant="hero" /> },
  { id: 'bus', label: 'Buses', icon: BusFront, content: <BusSearchForm variant="hero" /> },
  { id: 'cabs', label: 'Cabs', icon: CarFront, href: '/cabs' },
  { id: 'packages', label: 'Holidays', icon: Palmtree, content: <PackageSearchForm variant="hero" /> },
  { id: 'visa', label: 'Visa', icon: BookOpenCheck, content: <VisaSearchForm /> },
  { id: 'planner', label: 'AI Trip Planner', icon: MapPin, href: '/trip-planner' },
  { id: 'offers', label: 'Offers', icon: BadgePercent, href: '/offers' },
  { id: 'blog', label: 'Travel Stories', icon: BookOpenText, href: '/blog' },
  { id: 'services', label: 'Services', icon: ConciergeBell, href: '/services' },
  { id: 'contact', label: 'Contact & Help', icon: Headset, href: '/contact' },
]

/** Optional banner photo shown in a small strip at the top of a tab's form area. */
const panelBackgrounds: Record<string, string> = {
  // file already in /public (spaces are URL-encoded)
  trains: '/Daylight%20High-Speed%20Train%20and%20Mosque%20Skyline.png',
  bus: '/Modern%20Coach%20Bus%20by%20a%20Grand%20Mosque.png',
  hotels: '/Modern%20Plaza%20with%20Mosque%20and%20Pavilion.png',
  packages: '/Luxury%20Waterfront%20Escape%20with%20Mosque%20Views.png',
  visa: '/Passport%20to%20Paris%20Riverside.png',
}

const tabClass =
  'group relative flex min-w-[78px] flex-1 shrink-0 flex-col items-center gap-1.5 whitespace-nowrap px-2.5 pb-3 pt-4 text-[12.5px] font-medium transition-colors sm:text-[13.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--yellow)] focus-visible:ring-offset-1'

export function TravelSearchWidget() {
  const [activeTab, setActiveTab] = useState('flights')
  const activeItem = navItems.find((item) => item.id === activeTab)
  const content = activeItem && 'content' in activeItem ? activeItem.content : null
  const hasBanner = Boolean(panelBackgrounds[activeTab])

  return (
    <div className="mx-auto max-w-[1120px] rounded-[20px] bg-white shadow-[0_24px_60px_-20px_rgba(4,45,27,0.6)] ring-1 ring-black/5">
      {/* Service navigation attached to the card */}
      <div className="border-b border-neutral-200/80 px-2 sm:px-4">
        <div
          role="tablist"
          aria-label="Travel services"
          className="hide-scrollbar flex min-w-0 items-stretch justify-between overflow-x-auto"
        >
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const iconEl = (
              <Icon
                strokeWidth={isActive ? 2.2 : 1.7}
                className={cn(
                  'h-6 w-6 transition-transform group-hover:-translate-y-0.5 sm:h-[27px] sm:w-[27px]',
                  isActive ? 'text-[var(--green-dark)]' : 'text-neutral-600 group-hover:text-[var(--green-dark)]'
                )}
                aria-hidden="true"
              />
            )

            if ('href' in item) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(tabClass, 'text-neutral-700 hover:text-[var(--green-dark)]')}
                >
                  {iconEl}
                  <span>{item.label}</span>
                </Link>
              )
            }

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(item.id)}
                className={cn(tabClass, isActive ? 'text-[var(--green-dark)]' : 'text-neutral-700 hover:text-[var(--green-dark)]')}
              >
                {iconEl}
                <span className={cn(isActive && 'font-semibold')}>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-3 -bottom-px h-[3px] rounded-t-full bg-[var(--green-dark)] transition-opacity',
                    isActive ? 'opacity-100' : 'opacity-0'
                  )}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Search form — every tab except Visa uses the floating button */}
      <div
        role="tabpanel"
        className={cn('relative px-3.5 pt-4 sm:px-5 sm:pt-5', activeTab === 'visa' ? 'pb-4 sm:pb-5' : 'pb-0')}
      >
        {hasBanner && (
          // whole photo shown small, pinned right; its left edge fades into the white card
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 aspect-[3/1] h-[112px] sm:h-[128px]">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${panelBackgrounds[activeTab]})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 via-[22%] to-transparent to-[55%]" />
          </div>
        )}
        <div
          className={cn(
            'relative z-10 w-full',
            // push the fields down below the photo and hide the right-hand label that would cover it
            // (Visa has no top row, so its whole form is pushed down instead)
            // (Hotels keeps its tagline chips in the top row, so it hides nothing and uses less gap on desktop)
            hasBanner && activeTab !== 'visa' && activeTab !== 'hotels' && '[&_form>div:first-of-type]:!mb-[4.25rem] sm:[&_form>div:first-of-type]:!mb-[4.75rem] [&_form>div:first-of-type>div:last-child]:!hidden',
            activeTab === 'hotels' && '[&_form>div:first-of-type]:!mb-[4.25rem] md:[&_form>div:first-of-type]:!mb-[2rem]',
            activeTab === 'visa' && '[&_form]:pt-[4.25rem] sm:[&_form]:pt-[4.75rem]'
          )}
        >
          {content}
        </div>
      </div>
    </div>
  )
}