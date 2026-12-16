'use client'

import { FormEvent, useState } from 'react'
import { CheckCircle2, Mail, Send } from 'lucide-react'
import { apiRequest } from '@/lib/apiClient'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [mode, setMode] = useState<'subscribe' | 'unsubscribe'>('subscribe')
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)
    setLoading(true)

    try {
      const result = await apiRequest<{ message: string }>(`/newsletter/${mode}`, {
        method: 'POST',
        body: JSON.stringify({ email, source: 'website-footer' }),
        suppressErrorLog: true,
      })
      setEmail('')
      setStatus({ type: 'success', message: result.message })
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to subscribe right now.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-5 py-6 sm:py-7 md:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] md:items-center md:gap-8">
      <div>
        <div className="mb-2 flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffe679]/10 text-[#ffe679]">
            <Mail size={18} aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#ffe679]">A note from LemonTrip</p>
            <h2 className="mt-0.5 font-heading text-lg font-semibold text-white">Travel Notes</h2>
          </div>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-white/75">
          Get destination ideas, travel deals, and practical planning tips in your inbox.
        </p>
      </div>
      <div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row" noValidate>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
            disabled={loading}
            className="h-12 min-w-0 flex-1 rounded-xl border border-white/20 bg-[#001710]/40 px-4 text-sm text-white placeholder:text-white/50 focus:border-[#ffe679] focus:outline-none focus:ring-2 focus:ring-[#ffe679]/25 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ffe679] px-5 text-sm font-bold text-[#03271b] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60"
          >
            {loading ? 'Please wait…' : mode === 'subscribe' ? <>Subscribe <Send size={15} aria-hidden="true" /></> : 'Unsubscribe'}
          </button>
        </form>
        {status && (
          <p
            role={status.type === 'error' ? 'alert' : 'status'}
            className={`mt-3 flex items-start gap-2 text-xs ${status.type === 'success' ? 'text-[#B9F6C5]' : 'text-[#FFB4AB]'}`}
          >
            {status.type === 'success' && <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />}
            <span>{status.message}</span>
          </p>
        )}
        <button
          type="button"
          onClick={() => { setMode((current) => current === 'subscribe' ? 'unsubscribe' : 'subscribe'); setStatus(null) }}
          className="mt-2 min-h-8 text-left text-xs text-white/60 underline-offset-2 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {mode === 'subscribe' ? 'Already subscribed? Unsubscribe' : 'Back to newsletter signup'}
        </button>
      </div>
    </div>
  )
}