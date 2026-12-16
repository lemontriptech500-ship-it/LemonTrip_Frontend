'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Alert, Button, Input } from '@/components/ui'
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton'
import { AuthMethodToggle, type AuthMethod } from '@/components/auth/AuthMethodToggle'
import { PhoneOtpForm } from '@/components/auth/PhoneOtpForm'
import { useAuthStore } from '@/store/authStore'
import * as authService from '@/services/authService'
import { trackAnalyticsEvent } from '@/lib/analytics'

interface LoginFormProps {
  /** Called after a successful sign in. If omitted (the /login page), the
   *  user is redirected to ?callbackUrl or /profile like before. */
  onSuccess?: () => void
  /** Called when the "Forgot password?" link is clicked (used to close the pop-up) */
  onNavigate?: () => void
  /** Tighter spacing for the pop-up */
  compact?: boolean
}

export function LoginForm({ onSuccess, onNavigate, compact = false }: LoginFormProps) {
  const router = useRouter()
  const login = useAuthStore((state) => state.login)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [method, setMethod] = useState<AuthMethod>('otp')

  const finish = () => {
    trackAnalyticsEvent('login')
    if (onSuccess) {
      onSuccess()
      return
    }
    const callbackUrl = new URLSearchParams(window.location.search).get('callbackUrl')
    router.push(callbackUrl?.startsWith('/') && !callbackUrl.startsWith('//') ? callbackUrl : '/profile')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading(true)
    const result = await authService.login({ email: email.trim().toLowerCase(), password })
    setLoading(false)

    if (result.success && result.user) {
      login(result.user, result.token)
      finish()
    } else {
      setError(result.error || 'Login failed')
    }
  }

  const handleGoogleCredential = async (idToken: string) => {
    setError('')
    setLoading(true)
    try {
      const result = await authService.loginWithGoogle(idToken, 'signin')
      login(result.user, result.token)
      finish()
    } catch (googleError) {
      setError(googleError instanceof Error ? googleError.message : 'Google sign-in failed')
    } finally {
      setLoading(false)
    }
  }

  if (method === 'otp') {
    return (
      <div className={compact ? 'space-y-2.5' : 'space-y-4'}>
        <AuthMethodToggle value={method} onChange={(next) => { setMethod(next); setError('') }} />
        {error && <Alert variant="error" title="Login error">{error}</Alert>}
        <PhoneOtpForm purpose="login" compact={compact} onSuccess={finish} />
        <div className="relative py-1 text-center text-xs text-[var(--color-text-secondary)] before:absolute before:left-0 before:right-0 before:top-1/2 before:border-t before:border-[var(--color-border)]">
          <span className="relative bg-[var(--color-surface)] px-3">or continue with</span>
        </div>
        <GoogleSignInButton mode="signin" onCredential={handleGoogleCredential} />
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-2.5' : 'space-y-4'}>
      <AuthMethodToggle value={method} onChange={(next) => { setMethod(next); setError('') }} />
      {error && <Alert variant="error" title="Login error">{error}</Alert>}
      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => { setEmail(event.target.value); setError('') }}
        leadingIcon={<Mail size={18} />}
        required
      />
      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        placeholder="Enter your password"
        value={password}
        onChange={(event) => { setPassword(event.target.value); setError('') }}
        leadingIcon={<LockKeyhole size={18} />}
        trailingIcon={
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--green-2)]"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
        required
      />
      <div className="flex justify-end">
        <Button variant="ghost" size="sm" asChild className="h-auto p-0">
          <a href="/forgot-password" onClick={onNavigate}>Forgot password?</a>
        </Button>
      </div>
      <Button type="submit" fullWidth size={compact ? undefined : 'lg'} loading={loading} className={`mx-auto !flex !h-10 ${compact ? '!w-full' : '!w-auto'} min-w-[170px] !rounded-full !bg-[var(--green-dark)] !px-8 text-[13px] font-extrabold uppercase tracking-wide !text-white !shadow-[0_8px_20px_-12px_rgba(6,59,36,0.8)] hover:!bg-[var(--green-2)] focus-visible:!ring-[var(--green-2)]`}>
        Sign in
      </Button>
      <div className="relative py-1 text-center text-xs text-[var(--color-text-secondary)] before:absolute before:left-0 before:right-0 before:top-1/2 before:border-t before:border-[var(--color-border)]">
        <span className="relative bg-[var(--color-surface)] px-3">or continue with</span>
      </div>
      <GoogleSignInButton mode="signin" onCredential={handleGoogleCredential} />
    </form>
  )
}