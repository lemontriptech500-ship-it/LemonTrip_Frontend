'use client'

import { OPEN_ANALYTICS_SETTINGS_EVENT } from '@/lib/analytics'

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_ANALYTICS_SETTINGS_EVENT))}
      className="transition-colors hover:text-white"
    >
      Cookie settings
    </button>
  )
}
