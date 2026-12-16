'use client'

import { useEffect, useState } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import {
  ANALYTICS_CONSENT_EVENT,
  getAnalyticsConsent,
  OPEN_ANALYTICS_SETTINGS_EVENT,
  setAnalyticsConsent,
  type AnalyticsConsent as ConsentValue,
} from '@/lib/analytics'

const gaId = process.env.NEXT_PUBLIC_GA_ID

export function AnalyticsConsent() {
  const [consent, setConsent] = useState<ConsentValue>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    setConsent(getAnalyticsConsent())

    const updateConsent = () => setConsent(getAnalyticsConsent())
    const openSettings = () => setSettingsOpen(true)

    window.addEventListener(ANALYTICS_CONSENT_EVENT, updateConsent)
    window.addEventListener(OPEN_ANALYTICS_SETTINGS_EVENT, openSettings)

    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, updateConsent)
      window.removeEventListener(OPEN_ANALYTICS_SETTINGS_EVENT, openSettings)
    }
  }, [])

  const saveConsent = (nextConsent: Exclude<ConsentValue, null>) => {
    setAnalyticsConsent(nextConsent)
    setConsent(nextConsent)
    setSettingsOpen(false)
  }

  return (
    <>
      {gaId && consent === 'granted' && <GoogleAnalytics gaId={gaId} />}
      {(consent === null || settingsOpen) && (
        <aside
          aria-label="Analytics preferences"
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-xl rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-800 shadow-2xl"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">Your privacy matters</h2>
              <p className="mt-1 text-sm leading-5 text-neutral-600">
                Allow Google Analytics and Microsoft Clarity to measure site usage? You can change this choice later in Cookie settings.
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => saveConsent('denied')}
                className="rounded-lg border border-neutral-300 px-3 py-2 text-sm font-medium hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-700"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => saveConsent('granted')}
                className="rounded-lg bg-[#0b6b46] px-3 py-2 text-sm font-medium text-white hover:bg-[#08583a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b6b46]"
              >
                Allow
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  )
}
