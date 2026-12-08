'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useAuthModalStore } from '@/store/authModalStore'

/** Pages that need a signed-in user. Logged-out visitors get the sign-in
 *  pop-up instead of being sent to a separate login page. */
const PROTECTED_PATHS = ['/profile', '/checkout', '/bookings', '/wallet']

const isProtected = (pathname: string) =>
  PROTECTED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))

const isSafeInternalPath = (value: string | null): value is string =>
  !!value && value.startsWith('/') && !value.startsWith('//')

/**
 * AuthModalLauncher
 * ------------------------------------------------------------
 * Mounted once (next to <AuthModal /> in Header.tsx). It makes the pop-up the
 * only sign-in / sign-up experience:
 *
 * 1. Any click on a link to a protected page (My Bookings, Checkout, Profile,
 *    Wallet ...) by a logged-out user opens the pop-up instead of navigating.
 *    After signing in the user continues to the page they clicked.
 * 2. Direct visits that the server redirects to `/?auth=signin&callbackUrl=...`
 *    (proxy.ts, the old /login and /signup URLs) open the pop-up on load and
 *    the query params are removed from the address bar.
 */
export function AuthModalLauncher() {
  const hasHydrated = useAuthStore((state) => state.hasHydrated)

  // 1) Intercept clicks on protected links
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return

      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin || !isProtected(url.pathname)) return

      const { hasHydrated: ready, isAuthenticated } = useAuthStore.getState()
      if (!ready || isAuthenticated) return

      event.preventDefault()
      useAuthModalStore.getState().open('signin', `${url.pathname}${url.search}`)
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  // 2) Open from ?auth=signin|signup&callbackUrl=/somewhere
  useEffect(() => {
    if (!hasHydrated) return
    const params = new URLSearchParams(window.location.search)
    const auth = params.get('auth')
    if (auth !== 'signin' && auth !== 'signup') return

    const callbackUrl = params.get('callbackUrl')
    params.delete('auth')
    params.delete('callbackUrl')
    const query = params.toString()
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`)

    if (useAuthStore.getState().isAuthenticated) {
      // already signed in: just continue to where they were going
      if (isSafeInternalPath(callbackUrl)) window.location.assign(callbackUrl)
      return
    }
    useAuthModalStore.getState().open(auth, isSafeInternalPath(callbackUrl) ? callbackUrl : undefined)
  }, [hasHydrated])

  return null
}
