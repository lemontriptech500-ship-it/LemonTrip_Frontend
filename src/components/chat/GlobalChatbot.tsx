'use client'

import { SUPPORT_WHATSAPP_URL } from '@/constants'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { Headphones, Loader2, Send, X } from 'lucide-react'
import { apiRequest } from '@/lib/apiClient'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface ChatResponse {
  answer: string
  conversationId: string | null
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982 1-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.002 5.45-4.437 9.884-9.889 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.143 1.588 5.945L.057 24l6.304-1.654a11.882 11.882 0 0 0 5.684 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.479-8.413" />
    </svg>
  )
}

const suggestedQuestions = [
  { label: 'Bookings', question: 'How can I view my bookings?' },
  { label: 'Trip planning', question: 'How can I plan a trip with LemonTrip?' },
  { label: 'Visa support', question: 'How do I check visa requirements?' },
]

const welcomeMessage: ChatMessage = {
  role: 'assistant',
  content: 'Hi! I can help with trip planning, bookings, and visa questions. What would you like to know?',
}

function formatAssistantMessage(content: string): string {
  return content
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/^\s{0,3}#{1,6}\s*/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/\|/g, '  ')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function GlobalChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage])
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [showTeaser, setShowTeaser] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open && window.matchMedia('(min-width: 640px)').matches) inputRef.current?.focus()
  }, [open])

  function closeChat() {
    setOpen(false)
    launcherRef.current?.focus()
  }

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  // Show the greeting bubble shortly after page load (once per page visit)
  useEffect(() => {
    const timer = setTimeout(() => setShowTeaser(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  // Auto-close the greeting bubble after 6 seconds
  useEffect(() => {
    if (!showTeaser) return
    const timer = setTimeout(() => setShowTeaser(false), 6000)
    return () => clearTimeout(timer)
  }, [showTeaser])

  async function submit(event: FormEvent) {
    event.preventDefault()
    const message = input.trim()
    if (!message || loading) return
    setInput('')
    setError(null)
    const nextMessages = [...messages, { role: 'user' as const, content: message }]
    setMessages(nextMessages)
    setLoading(true)
    try {
      const result = await apiRequest<ChatResponse>('/chat', {
        method: 'POST',
        body: JSON.stringify({
          message,
          history: messages.slice(-10),
          conversationId,
          liveContext: { page: pathname, search: Object.fromEntries(searchParams.entries()) },
        }),
        suppressErrorLog: true,
      })
      setMessages((current) => [...current, { role: 'assistant', content: result.answer }])
      setConversationId(result.conversationId)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Chat is temporarily unavailable.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-50 sm:bottom-6 sm:right-6">
      {open && (
        <section
          id="lemontrip-assistant"
          aria-labelledby="lemontrip-assistant-title"
          onKeyDown={(event) => {
            if (event.key === 'Escape') closeChat()
          }}
          className="offer-surface mb-3 flex h-[min(480px,calc(100dvh-5rem-env(safe-area-inset-bottom)))] w-[min(360px,calc(100vw-1.5rem))] flex-col overflow-hidden sm:h-[min(480px,calc(100dvh-10.5rem))]"
        >
          <header className="flex shrink-0 items-center gap-3 border-b border-neutral-200 bg-white px-4 py-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--green-dark)]">
              <Headphones size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="lemontrip-assistant-title" className="text-sm font-bold text-black">LemonTrip Assistant</h2>
              <p className="mt-0.5 text-xs text-neutral-600">Travel planning and booking help</p>
            </div>
            <button type="button" onClick={closeChat} className="grid size-10 shrink-0 place-items-center rounded-lg text-neutral-600 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-2)]" aria-label="Close chat">
              <X size={19} aria-hidden="true" />
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-neutral-50 p-4">
            <div role="log" aria-label="Conversation" className="space-y-3">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <p className={`max-w-[88%] break-words whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'rounded-br-sm bg-[var(--green-dark)] text-white' : 'rounded-bl-sm border border-neutral-200 bg-white text-neutral-800'}`}>
                    <span className="sr-only">{message.role === 'user' ? 'You: ' : 'LemonTrip Assistant: '}</span>
                    {message.role === 'assistant' ? formatAssistantMessage(message.content) : message.content}
                  </p>
                </div>
              ))}
            </div>
            {messages.length === 1 && (
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Suggested questions">
                {suggestedQuestions.map(({ label, question }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => { setInput(question); inputRef.current?.focus() }}
                    className="min-h-9 rounded-full border border-neutral-200 bg-white px-3 text-xs font-semibold text-[var(--green-dark)] hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-2)]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            {loading && <p role="status" className="mt-3 flex items-center gap-2 text-xs text-neutral-600"><Loader2 size={15} className="motion-safe:animate-spin" aria-hidden="true" /> Preparing a reply…</p>}
            {error && <p role="alert" className="mt-3 break-words rounded-lg bg-[var(--color-error-bg)] px-3 py-2 text-xs text-[var(--color-error)]">{error}</p>}
            <div ref={endRef} />
          </div>

          <form onSubmit={submit} className="flex shrink-0 gap-2 border-t border-neutral-200 bg-white p-3">
            <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} disabled={loading} maxLength={1200} placeholder="Type your question" aria-label="Message LemonTrip Assistant" className="min-w-0 flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-base text-black outline-none placeholder:text-neutral-500 focus:border-[var(--green-2)] focus:ring-2 focus:ring-[var(--color-accent-soft)] sm:text-sm" />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Send message" className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--green-dark)] text-white transition-colors enabled:hover:bg-[var(--color-secondary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)] disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500">
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
          <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex min-h-11 shrink-0 items-center justify-center gap-2 border-t border-neutral-200 bg-white px-3 text-xs font-semibold text-[var(--green-dark)] hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--green-2)] sm:hidden">
            <WhatsAppIcon /> Continue on WhatsApp
          </a>
        </section>
      )}
      {!open && showTeaser && (
        <div className="offer-surface relative mb-3 hidden w-[min(235px,calc(100vw-1.5rem))] sm:block px-4 py-3 pr-10 shadow-lg">
          <button type="button" onClick={() => setShowTeaser(false)} aria-label="Dismiss message" className="absolute right-2 top-2 grid size-7 place-items-center rounded-full text-neutral-600 hover:bg-neutral-100"><X size={14} aria-hidden="true" /></button>
          <button type="button" onClick={() => { setShowTeaser(false); setOpen(true) }} className="text-left">
            <span className="block text-sm font-bold text-black">Need help with a trip?</span>
            <span className="mt-0.5 block text-xs text-neutral-600">Ask LemonTrip Assistant.</span>
          </button>
        </div>
      )}
      <div className="flex flex-col items-end gap-3">
        <button
          ref={launcherRef}
          type="button"
          onClick={() => { setShowTeaser(false); setOpen((value) => !value) }}
          aria-expanded={open}
          aria-controls={open ? 'lemontrip-assistant' : undefined}
          aria-label={open ? 'Close LemonTrip Assistant' : 'Open LemonTrip Assistant'}
          className="grid size-11 place-items-center rounded-full border border-white/20 bg-[var(--green-dark)] text-white shadow-lg transition-colors hover:bg-[var(--color-secondary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)] sm:size-14"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Headphones size={24} aria-hidden="true" />}
        </button>
        <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with LemonTrip on WhatsApp" title="Chat with LemonTrip on WhatsApp" className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#25D366] sm:flex text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] sm:h-12 sm:w-12">
          <WhatsAppIcon />
        </a>
      </div>
    </div>
  )
}
