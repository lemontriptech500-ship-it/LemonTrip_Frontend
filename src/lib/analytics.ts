'use client'

import { sendGAEvent } from '@next/third-parties/google'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export type AnalyticsConsent = 'granted' | 'denied' | null
export type AnalyticsEventName =
  | 'sign_up'
  | 'login'
  | 'flight_search'
  | 'hotel_search'
  | 'bus_search'
  | 'train_search'
  | 'package_search'
  | 'visa_search'
  | 'booking_attempt'

export type PurchaseItemType = 'flight' | 'bus' | 'train' | 'package' | 'cab'

export const ANALYTICS_CONSENT_EVENT = 'lemontrip:analytics-consent-change'
export const OPEN_ANALYTICS_SETTINGS_EVENT = 'lemontrip:open-analytics-settings'

const CONSENT_STORAGE_KEY = 'lemontrip-analytics-consent'
const confirmedPaymentStatuses = new Set(['SUCCESS', 'CONFIRMED', 'COMPLETED', 'PAID'])
const sentPurchaseIds = new Set<string>()
let sessionConsent: AnalyticsConsent | undefined

export function getAnalyticsConsent(): AnalyticsConsent {
  if (sessionConsent !== undefined) return sessionConsent
  if (typeof window === 'undefined') return null

  try {
    const storedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return storedConsent === 'granted' || storedConsent === 'denied' ? storedConsent : null
  } catch {
    return null
  }
}

export function setAnalyticsConsent(consent: Exclude<AnalyticsConsent, null>) {
  sessionConsent = consent
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent)
  } catch {
    // Keep the choice for this page session when browser storage is unavailable.
  }
  window.gtag?.('consent', 'update', {
    analytics_storage: consent,
    ad_storage: 'denied',
  })
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT))
}

export function trackAnalyticsEvent(
  eventName: AnalyticsEventName,
  parameters: Record<string, string | number> = {},
) {
  if (!process.env.NEXT_PUBLIC_GA_ID || getAnalyticsConsent() !== 'granted') return
  sendGAEvent('event', eventName, parameters)
}

export function isConfirmedPaymentStatus(status: string) {
  return confirmedPaymentStatuses.has(status.trim().toUpperCase())
}

export function trackRazorpayPurchase(
  transactionId: string,
  amountInMinorUnits: number,
  currency: string,
  itemType: PurchaseItemType,
) {
  const normalizedCurrency = currency.trim().toUpperCase()
  if (
    !transactionId.trim() ||
    !Number.isInteger(amountInMinorUnits) ||
    amountInMinorUnits <= 0 ||
    !/^[A-Z]{3}$/.test(normalizedCurrency) ||
    !process.env.NEXT_PUBLIC_GA_ID ||
    getAnalyticsConsent() !== 'granted' ||
    sentPurchaseIds.has(transactionId)
  ) {
    return
  }

  let value: number
  try {
    const fractionDigits = new Intl.NumberFormat('en', {
      style: 'currency',
      currency: normalizedCurrency,
    }).resolvedOptions().maximumFractionDigits
    if (fractionDigits === undefined) return
    value = amountInMinorUnits / 10 ** fractionDigits
  } catch {
    return
  }

  sentPurchaseIds.add(transactionId)
  sendGAEvent('event', 'purchase', {
    transaction_id: transactionId,
    value,
    currency: normalizedCurrency,
    item_type: itemType,
  })
}
