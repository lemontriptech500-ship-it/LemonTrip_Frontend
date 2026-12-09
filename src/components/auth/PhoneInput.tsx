'use client'

import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { COUNTRIES, DEFAULT_COUNTRY_ISO, type Country } from '@/constants/countries'

interface PhoneInputProps {
  label?: string
  /** National number only (digits the user typed, without the country code). */
  value: string
  onChange: (value: string) => void
  country: Country
  onCountryChange: (country: Country) => void
  disabled?: boolean
  autoFocus?: boolean
  placeholder?: string
}

export const getDefaultCountry = (): Country =>
  COUNTRIES.find((country) => country.iso === DEFAULT_COUNTRY_ISO) ?? COUNTRIES[0]

function Flag({ iso }: { iso: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={`https://flagcdn.com/w40/${iso.toLowerCase()}.png`}
      alt=""
      width={20}
      height={14}
      loading="lazy"
      className="h-[14px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-black/10"
    />
  )
}

/**
 * Phone field with a searchable country-code drop-down (MakeMyTrip style):
 * flag + dial code on the left, the number on the right.
 */
export function PhoneInput({
  label = 'Phone number',
  value,
  onChange,
  country,
  onCountryChange,
  disabled = false,
  autoFocus = false,
  placeholder = 'Enter your mobile number',
}: PhoneInputProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, '')
    if (!q) return COUNTRIES
    return COUNTRIES.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.iso.toLowerCase() === q ||
        item.dial.replace('+', '').startsWith(q),
    )
  }, [query])

  useEffect(() => {
    if (!open) return
    searchRef.current?.focus()
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  const choose = (item: Country) => {
    onCountryChange(item)
    setOpen(false)
    setQuery('')
  }

  return (
    <div className="flex flex-col gap-1.5" ref={rootRef}>
      <label htmlFor={id} className={`text-label text-[var(--color-text-primary)] ${disabled ? 'opacity-50' : ''}`}>
        {label}
      </label>

      <div className="relative">
        <div
          className={`flex h-11 items-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-150 focus-within:border-[var(--color-accent)] focus-within:ring-2 focus-within:ring-[rgba(17,128,71,0.18)] ${
            disabled ? 'cursor-not-allowed bg-[var(--color-surface-secondary)] opacity-50' : 'hover:border-[var(--color-border-strong)]'
          }`}
        >
          <button
            type="button"
            disabled={disabled}
            onClick={() => setOpen((current) => !current)}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label={`Country code ${country.name} ${country.dial}`}
            className="flex h-full shrink-0 items-center gap-1.5 rounded-l-[var(--radius-md)] border-r border-[var(--color-border)] px-3 text-sm font-medium text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            <Flag iso={country.iso} />
            <span>{country.dial}</span>
            <ChevronDown size={14} aria-hidden="true" className={`text-[var(--color-text-muted)] transition ${open ? 'rotate-180' : ''}`} />
          </button>
          <input
            id={id}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder={placeholder}
            value={value}
            disabled={disabled}
            autoFocus={autoFocus}
            onChange={(event) => onChange(event.target.value.replace(/[^\d\s-]/g, ''))}
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
        </div>

        {open && (
          <div
            className="absolute left-0 top-[calc(100%+4px)] z-30 w-full max-w-[340px] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xl"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                // Close only the list, not the whole pop-up.
                event.stopPropagation()
                setOpen(false)
              }
            }}
          >
            <div className="relative border-b border-[var(--color-border)] p-2">
              <Search size={14} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Country name or code"
                aria-label="Search country"
                className="h-9 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] pl-8 pr-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
              />
            </div>
            <ul role="listbox" aria-label="Country code" className="max-h-56 overflow-y-auto py-1">
              {filtered.length === 0 && (
                <li className="px-3 py-3 text-center text-xs text-[var(--color-text-muted)]">No country found</li>
              )}
              {filtered.map((item) => {
                const selected = item.iso === country.iso
                return (
                  <li key={item.iso} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onClick={() => choose(item)}
                      className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] transition hover:bg-[var(--color-surface-secondary)] ${
                        selected ? 'bg-[var(--color-surface-secondary)] font-semibold' : ''
                      }`}
                    >
                      <Flag iso={item.iso} />
                      <span className="min-w-0 flex-1 truncate text-[var(--color-text-primary)]">
                        {item.name} <span className="text-[var(--color-text-secondary)]">({item.dial})</span>
                      </span>
                      <span className="text-[11px] text-[var(--color-text-muted)]">{item.iso}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}