'use client'

import React, { useEffect, useState } from 'react'
import { KeyRound } from 'lucide-react'
import { Alert, Button, Input } from '@/components/ui'
import { useAuthStore } from '@/store/authStore'
import * as authService from '@/services/authService'
import { PhoneInput, getDefaultCountry } from '@/components/auth/PhoneInput'
import type { Country } from '@/constants/countries'
import {
  firebasePhoneError,
  resetFirebasePhoneCode,
  sendFirebasePhoneCode,
  signOutFirebasePhoneUser,
  type FirebasePhoneChallenge,
} from '@/lib/firebasePhone'

const RESEND_SECONDS = 60
const RECAPTCHA_ID = 'lemontrip-phone-recaptcha'

interface PhoneOtpFormProps {
  /** 'login' for existing accounts, 'signup' to create one with just a phone number. */
  purpose: authService.OtpPurpose
  /** Called after the code is verified and the user is signed in. */
  onSuccess: () => void
  compact?: boolean
}

/**
 * Two-step phone OTP flow shared by the Sign in and Create account tabs
 * (mirrors the mobile app):
 *   1. details  -> country code + phone number -> "Send code"
 *   2. code     -> 6-digit SMS code -> "Verify"
 */
export function PhoneOtpForm({ purpose, onSuccess, compact = false }: PhoneOtpFormProps) {
  const login = useAuthStore((state) => state.login)
  const isSignup = purpose === 'signup'
  const [step, setStep] = useState<'details' | 'code'>('details')
  const [country, setCountry] = useState<Country>(getDefaultCountry)
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const [challenge, setChallenge] = useState<FirebasePhoneChallenge | null>(null)

  useEffect(() => () => resetFirebasePhoneCode(), [])

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = window.setTimeout(() => setCooldown((seconds) => seconds - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [cooldown])

  // Country code + number typed by the user, e.g. "+919876543210"
  const nationalDigits = phone.replace(/\D/g, '').replace(/^0+/, '')
  const fullPhone = `${country.dial}${nationalDigits}`
  // Send code stays grey until a complete number is entered (10 digits for India)
  const phoneReady = country.dial === '+91' ? nationalDigits.length === 10 : nationalDigits.length >= 6

  const sendCode = async () => {
    setError('')
    setNotice('')
    if (nationalDigits.length < 6 || nationalDigits.length > 14) return setError('Enter a valid phone number.')

    setLoading(true)
    // 1) Server pre-check so we never spend an SMS on an unknown/duplicate number.
    const check = await authService.checkPhoneAccount(fullPhone, purpose)
    if (!check.success) { setLoading(false); return setError(check.message) }
    // 2) Firebase sends the SMS (invisible reCAPTCHA).
    try {
      setChallenge(await sendFirebasePhoneCode(fullPhone, RECAPTCHA_ID))
    } catch (reason) {
      setLoading(false)
      return setError(firebasePhoneError(reason))
    }
    setLoading(false)
    setStep('code')
    setCode('')
    setCooldown(RESEND_SECONDS)
    setNotice(
      `We've sent a 6-digit code to ${fullPhone}.`
    )
  }

  const verifyCode = async () => {
    setError('')
    if (!/^\d{6}$/.test(code)) return setError('Enter the 6-digit code.')
    if (!challenge) return setError('Request a verification code first.')
    setLoading(true)
    let idToken: string
    try {
      idToken = await challenge.confirm(code)
    } catch (reason) {
      setLoading(false)
      return setError(firebasePhoneError(reason))
    }
    const result = await authService.loginWithFirebasePhone(idToken, purpose)
    void signOutFirebasePhoneUser()
    setLoading(false)
    if (result.success && result.user && result.token) {
      login(result.user, result.token)
      onSuccess()
    } else {
      setError(result.error || 'Verification failed')
    }
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return
    if (step === 'details') void sendCode()
    else void verifyCode()
  }

  const phoneInput = (
    <PhoneInput
      value={phone}
      onChange={(value) => { setPhone(value); setError('') }}
      country={country}
      onCountryChange={(next) => { setCountry(next); setError('') }}
      disabled={step === 'code'}
      autoFocus={!compact && step === 'details'}
    />
  )

  return (
    <form onSubmit={onSubmit} noValidate className={compact ? 'space-y-2.5' : 'space-y-4'}>
      <div id={RECAPTCHA_ID} />
      {error && <Alert variant="error" title={isSignup ? 'Sign-up error' : 'Login error'}>{error}</Alert>}
      {notice && !error && <Alert variant="info">{notice}</Alert>}

      {step === 'details' ? (
        <>
          {phoneInput}
          <button
            type="submit"
            disabled={!phoneReady || loading}
            className={`mx-auto flex h-10 min-w-[170px] items-center justify-center gap-2 rounded-full px-8 text-[13px] font-extrabold uppercase tracking-wide transition-colors ${compact ? 'w-full' : 'w-auto'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)] focus-visible:ring-offset-2 ${
              phoneReady
                ? 'bg-[var(--green-dark)] text-white shadow-[0_8px_20px_-12px_rgba(6,59,36,0.8)] hover:bg-[var(--green-2)]'
                : 'cursor-not-allowed bg-neutral-200 text-white'
            } disabled:opacity-100`}
          >
            {loading ? 'Sending…' : 'Send code'}
          </button>
        </>
      ) : (
        <>
          {phoneInput}
          <Input
            label="Verification code"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="6-digit code"
            maxLength={6}
            value={code}
            onChange={(event) => { setCode(event.target.value.replace(/\D/g, '').slice(0, 6)); setError('') }}
            leadingIcon={<KeyRound size={18} />}
            autoFocus
            required
          />
          <Button type="submit" fullWidth size={compact ? undefined : 'lg'} loading={loading} className={`mx-auto !flex !h-10 ${compact ? '!w-full' : '!w-auto'} min-w-[170px] !rounded-full !bg-[var(--green-dark)] !px-8 text-[13px] font-extrabold uppercase tracking-wide !text-white !shadow-[0_8px_20px_-12px_rgba(6,59,36,0.8)] hover:!bg-[var(--green-2)] focus-visible:!ring-[var(--green-2)]`}>
            {isSignup ? 'Verify & create account' : 'Verify & sign in'}
          </Button>
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => { setStep('details'); setCode(''); setError(''); setNotice('') }}
              className="font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline"
            >
              Change number
            </button>
            <button
              type="button"
              onClick={() => void sendCode()}
              disabled={cooldown > 0 || loading}
              className="font-semibold text-[var(--green-2)] hover:underline disabled:cursor-not-allowed disabled:text-[var(--color-text-muted)] disabled:no-underline"
            >
              {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
            </button>
          </div>
        </>
      )}
    </form>
  )
}