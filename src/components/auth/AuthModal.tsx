'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import { useAuthModalStore } from '@/store/authModalStore'
import { LoginForm } from '@/components/auth/LoginForm'
import { SignupForm } from '@/components/auth/SignupForm'
import { AuthImageSlider } from '@/components/auth/AuthImageSlider'

/**
 * AuthModal
 * ------------------------------------------------------------
 * Login / Register pop-up (MakeMyTrip style). Rendered in a portal
 * on <body> so it sits above the header and hero on every page.
 * Mount ONCE (in Header.tsx) and open it with
 * useAuthModalStore().open('signin' | 'signup').
 *
 * Esc / clicking the dim background / the X button closes it. Page
 * scroll is locked while it is open and focus returns to the button
 * that opened it.
 *
 * The left panel is an image slider (AuthImageSlider.tsx) using
 * /goa2.jpg, /goa3.jpg and /manali5.jpg from the public folder.
 */
export function AuthModal() {
  const { isOpen, mode, redirectTo, close, setMode } = useAuthModalStore()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const formScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!isOpen) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    dialogRef.current?.focus({ preventScroll: true })

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [isOpen, close])

  useEffect(() => {
    if (formScrollRef.current) formScrollRef.current.scrollTop = 0
  }, [mode, isOpen])

  if (!mounted || !isOpen) return null

  const handleSuccess = () => {
    close()
    if (redirectTo) router.push(redirectTo)
  }

  const isSignin = mode === 'signin'

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      {/* Neutral dark backdrop (no blur, no colour tint) like MakeMyTrip */}
      <div
        className="absolute inset-0 bg-black/60 animate-in fade-in"
        onClick={close}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        tabIndex={-1}
        className="relative z-10 flex h-[min(500px,calc(100dvh-1.5rem))] sm:h-[min(500px,calc(100dvh-3rem))] w-full max-w-[800px] overflow-hidden rounded-2xl bg-[var(--color-surface)] shadow-2xl outline-none animate-in fade-in zoom-in-95"
      >
        {/* Brand panel (hidden on small screens) */}
        <AuthImageSlider heading="Go further with every journey." />

        {/* Form panel */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col p-4 sm:p-6">
          {/* Tabs + close button share one row so they never overlap */}
          <div className="mb-3 flex shrink-0 items-center justify-between gap-2 sm:gap-3">
            <div
              role="tablist"
              aria-label="Sign in or create account"
              className="grid flex-1 grid-cols-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-secondary)] p-0.5 sm:w-[250px] sm:flex-none"
            >
              {(['signin', 'signup'] as const).map((tab) => {
                const active = mode === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(tab)}
                    className={`min-h-8 rounded-full px-1.5 py-1 text-xs font-semibold transition-colors sm:px-3 ${
                      active
                        ? 'bg-[var(--green-dark)] text-white shadow-sm'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    {tab === 'signin' ? 'Sign in' : 'Create account'}
                  </button>
                )
              })}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] ring-1 ring-[var(--color-border)] transition hover:text-[var(--color-error)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div ref={formScrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable] pr-1">
          <h2 id="auth-modal-title" className="text-xl font-bold text-[var(--color-text-primary)]">
            {isSignin ? 'Sign in to LemonTrip' : 'Create your account'}
          </h2>
          <p className="mb-3 mt-0.5 text-[13px] text-[var(--color-text-secondary)]">
            {isSignin
              ? 'Pick up where your next journey left off.'
              : 'Book faster and keep every trip in one place.'}
          </p>

          {isSignin ? (
            <LoginForm compact onSuccess={handleSuccess} onNavigate={close} />
          ) : (
            <SignupForm compact onSuccess={handleSuccess} />
          )}

          <p className="mt-3 text-center text-[11px] text-[var(--color-text-muted)]">
            By continuing, you agree to our{' '}
            <a href="/terms" onClick={close} className="font-medium text-[var(--green-2)] hover:underline">Terms</a>{' '}
            and{' '}
            <a href="/privacy" onClick={close} className="font-medium text-[var(--green-2)] hover:underline">Privacy Policy</a>.
          </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}