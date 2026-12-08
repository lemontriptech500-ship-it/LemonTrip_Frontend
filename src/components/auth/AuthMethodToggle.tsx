'use client'

import React from 'react'

export type AuthMethod = 'password' | 'otp'

interface AuthMethodToggleProps {
  value: AuthMethod
  onChange: (method: AuthMethod) => void
  passwordLabel?: string
  otpLabel?: string
}

/** Small segmented control: "Phone OTP" (first, default) vs "Email & password". */
export function AuthMethodToggle({
  value,
  onChange,
  passwordLabel = 'Email & password',
  otpLabel = 'Phone OTP',
}: AuthMethodToggleProps) {
  const options: { id: AuthMethod; label: string }[] = [
    { id: 'otp', label: otpLabel },
    { id: 'password', label: passwordLabel },
  ]
  return (
    <div
      role="radiogroup"
      aria-label="Choose how to continue"
      className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-1"
    >
      {options.map((option) => {
        const active = value === option.id
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.id)}
            className={`min-h-9 rounded-md px-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
              active
                ? 'bg-[var(--color-surface)] text-[var(--color-text-primary)] shadow-sm ring-1 ring-[var(--color-border)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}