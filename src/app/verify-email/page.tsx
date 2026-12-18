'use client'

import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'
import { ApiError, apiRequest } from '@/lib/apiClient'
import { Card, Container } from '@/components/ui'

export default function VerifyEmailPage() {
  const [state, setState] = useState<'ready' | 'busy' | 'done' | 'invalid' | 'retry'>('ready')

  // Keep the fragment only in this page instance, including during a network retry.
  const captured = useRef<string | null>(null)
  useLayoutEffect(() => {
    if (captured.current !== null) return
    const fragment = window.location.hash.slice(1)
    window.history.replaceState(window.history.state, '', window.location.pathname)
    captured.current = /^[A-Za-z0-9_-]{43}$/.test(fragment) ? fragment : ''
    if (!captured.current) queueMicrotask(() => setState('invalid'))
  }, [])

  async function confirm() {
    const token = captured.current
    if (!token || state === 'busy') return
    setState('busy')
    try {
      await apiRequest('/auth/email/verify', { method: 'POST', body: JSON.stringify({ token }), suppressErrorLog: true })
      setState('done')
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 400) return setState('retry')
      setState('invalid')
    }
    captured.current = ''
  }

  return (
    <Container>
      <Card className="mx-auto my-16 max-w-md space-y-4 p-6 text-center">
        <h1 className="text-xl font-bold">{state === 'done' ? 'Email verified' : 'Verify your LemonTrip email'}</h1>
        <p role="status" className="text-sm text-[var(--color-text-muted)]">
          {state === 'done' ? 'You can return to LemonTrip on the web or in the app.' :
            state === 'invalid' ? 'This link is invalid, expired or already used. Request a new link from your profile or the app sign-in screen.' :
            state === 'retry' ? 'We couldn’t confirm your email. Please try again.' :
            'Only confirm if you requested this email for your account.'}
        </p>
        {state === 'done' || state === 'invalid' ?
          <Link href="/profile" className="font-semibold text-emerald-800">Go to profile</Link> :
          <button onClick={confirm} disabled={state === 'busy'} className="rounded-lg bg-emerald-900 px-5 py-3 font-semibold text-white">
            {state === 'busy' ? 'Verifying…' : 'Verify email'}
          </button>}
      </Card>
    </Container>
  )
}