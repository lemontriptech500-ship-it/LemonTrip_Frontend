'use client'

import React, { useState } from 'react'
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
import Link from 'next/link'
import { FlightSearchForm } from './FlightSearchForm'
import { HotelSearchForm } from './HotelSearchForm'
import { BusSearchForm } from './BusSearchForm'
import { TrainSearchForm } from './TrainSearchForm'
import { PackageSearchForm } from './PackageSearchForm'
import { VisaSearchForm } from './VisaSearchForm'
import { CabSearchForm } from '@/components/cabs/CabSearchForm'
import { cn } from '@/lib/utils'
import { TravelServiceIcon } from '@/components/common/TravelServiceIcon'

/**
 * TravelSearchWidget — MakeMyTrip-style hero search card.
 * ------------------------------------------------------------
 * Searchable categories swap the form below; the remaining destinations
 * link to their corresponding service pages.
 */

type NavItem =
  | { id: string; label: string; icon: LucideIcon; content: React.ReactNode }
  | { id: string; label: string; icon: LucideIcon; href: string }

const navItems: NavItem[] = [
  { id: 'flights', label: 'Flights', icon: Plane, content: <FlightSearchForm variant="hero" /> },
  { id: 'hotels', label: 'Hotels', icon: Building2, content: <HotelSearchForm variant="hero" /> },
  { id: 'trains', label: 'Trains', icon: TrainFront, content: <TrainSearchForm variant="hero" /> },
  { id: 'bus', label: 'Buses', icon: BusFront, content: <BusSearchForm variant="hero" /> },
  { id: 'cabs', label: 'Cabs', icon: CarFront, content: <CabSearchForm /> },
  { id: 'packages', label: 'Holidays', icon: Palmtree, content: <PackageSearchForm variant="hero" /> },
  { id: 'visa', label: 'Visa', icon: BookOpenCheck, content: <VisaSearchForm /> },
  { id: 'planner', label: 'AI Trip Planner', icon: MapPin, href: '/trip-planner' },
  { id: 'offers', label: 'Offers', icon: BadgePercent, href: '/offers' },
  { id: 'blog', label: 'Travel Stories', icon: BookOpenText, href: '/blog' },
  { id: 'services', label: 'Services', icon: ConciergeBell, href: '/services' },
  { id: 'contact', label: 'Contact & Help', icon: Headset, href: '/contact' },
]

const tabClass =
  'group relative flex min-w-[78px] flex-1 shrink-0 flex-col items-center gap-1.5 whitespace-nowrap px-2.5 pb-2.5 pt-2.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--yellow)] focus-visible:ring-offset-1 sm:pb-3 sm:pt-4 sm:text-[12px]'

export function TravelSearchWidget() {
  const [activeTab, setActiveTab] = useState('flights')
  const activeItem = navItems.find((item) => item.id === activeTab)
  const content = activeItem && 'content' in activeItem ? activeItem.content : null

  return (
    <div className="mx-auto max-w-[1120px] rounded-[20px] bg-white shadow-[0_24px_60px_-20px_rgba(4,45,27,0.6)] ring-1 ring-black/5">
      {/* Search categories */}
      <div className="border-b border-neutral-200/80 px-2 sm:px-4">
        <nav aria-label="Travel services" className="hide-scrollbar flex min-w-0 items-stretch justify-between overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isSearchTab = 'content' in item
            const isActive = isSearchTab && activeTab === item.id
            const iconEl = <TravelServiceIcon icon={Icon} active={isActive} />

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
                aria-pressed={isActive}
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
        </nav>
      </div>

      {/* Search form */}
      <div
        role="region"
        aria-label={`${activeItem?.label ?? 'Travel'} search`}
        className={cn('relative px-3.5 pt-4 sm:px-5 sm:pt-5', activeTab === 'visa' ? 'pb-4 sm:pb-5' : 'pb-0')}
      >
        {content}
      </div>
    </div>
  )
}