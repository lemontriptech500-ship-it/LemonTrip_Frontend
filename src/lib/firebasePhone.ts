import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, signOut, type ConfirmationResult } from 'firebase/auth'

export interface FirebasePhoneChallenge {
  /** Confirms the SMS code and resolves with a Firebase ID token. */
  confirm(code: string): Promise<string>
}

let verifier: RecaptchaVerifier | null = null

function firebaseAuth() {
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  }
  if (Object.values(config).some((value) => !value?.trim())) throw new Error('FIREBASE_WEB_CONFIG_MISSING')
  const app = getApps().length ? getApp() : initializeApp(config)
  const auth = getAuth(app)
  auth.languageCode = 'en'
  return auth
}

export function resetFirebasePhoneCode() {
  try { verifier?.clear() } catch { /* ignore */ }
  verifier = null
}

export async function signOutFirebasePhoneUser() {
  try { await signOut(firebaseAuth()) } catch { /* ignore */ }
}

/** `containerId` is the id of an empty element in the DOM that hosts the reCAPTCHA. */
export async function sendFirebasePhoneCode(phone: string, containerId: string): Promise<FirebasePhoneChallenge> {
  if (typeof document === 'undefined' || !document.getElementById(containerId)) throw new Error('FIREBASE_RECAPTCHA_NOT_READY')
  resetFirebasePhoneCode()
  const auth = firebaseAuth()
  verifier = new RecaptchaVerifier(auth, containerId, { size: 'invisible' })
  let confirmation: ConfirmationResult
  try {
    confirmation = await signInWithPhoneNumber(auth, phone, verifier)
  } catch (error) {
    resetFirebasePhoneCode()
    throw error
  }
  return {
    confirm: async (code) => {
      const credential = await confirmation.confirm(code)
      return credential.user.getIdToken(true)
    },
  }
}

export function firebasePhoneError(error: unknown): string {
  const message = error instanceof Error ? error.message : ''
  if (message === 'FIREBASE_WEB_CONFIG_MISSING') return 'Phone sign-in is not configured on this site.'
  if (message === 'FIREBASE_RECAPTCHA_NOT_READY') return 'Security verification is still loading. Try again in a moment.'
  const code = typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string' ? error.code : ''
  switch (code) {
    case 'auth/invalid-phone-number':
    case 'auth/missing-phone-number': return 'Enter a valid phone number with its country code.'
    case 'auth/invalid-verification-code': return 'That code is incorrect. Check it and try again.'
    case 'auth/code-expired':
    case 'auth/session-expired': return 'That code has expired. Request a new one.'
    case 'auth/too-many-requests':
    case 'auth/quota-exceeded': return 'Too many code requests. Wait a while before trying again.'
    case 'auth/network-request-failed': return 'Network error. Check your connection and try again.'
    case 'auth/captcha-check-failed':
    case 'auth/invalid-app-credential':
    case 'auth/app-not-authorized':
    case 'auth/unauthorized-domain': return 'Phone verification could not start. Check the Firebase configuration (authorized domains).'
    case 'auth/operation-not-allowed': return 'Phone sign-in is not enabled for this Firebase project.'
    default: return 'Phone verification could not be completed. Try again.'
  }
}
