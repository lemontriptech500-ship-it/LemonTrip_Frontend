'use client';

import { useEffect } from 'react';
import Clarity from '@microsoft/clarity';
import { ANALYTICS_CONSENT_EVENT, getAnalyticsConsent } from '@/lib/analytics'

let clarityInitialized = false

export default function ClarityInit() {
  useEffect(() => {
    const updateConsent = () => {
      const consent = getAnalyticsConsent()
      if (consent === 'granted') {
        if (!clarityInitialized) {
          Clarity.init('yn6p74i8ed')
          clarityInitialized = true
        }
        Clarity.consentV2({ ad_Storage: 'denied', analytics_Storage: 'granted' })
      } else if (clarityInitialized) {
        Clarity.consentV2({ ad_Storage: 'denied', analytics_Storage: 'denied' })
      }
    }

    updateConsent()
    window.addEventListener(ANALYTICS_CONSENT_EVENT, updateConsent)
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, updateConsent)
  }, []);

  return null;
}