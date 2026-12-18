import { apiRequest } from '@/lib/apiClient'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  emailVerified?: boolean
  phoneVerified?: boolean
  avatar?: string
  provider?: 'local' | 'google'
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

function normalizeUser(user: User): User {
  return { ...user, email: user.email || '', phone: user.phone || '' }
}

export async function login(credentials: {
  email: string
  password: string
}): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
  try {
    const result = await apiRequest<{ user: User; token: string }>('/auth/login', { method: 'POST', body: JSON.stringify(credentials) })
    return { success: true, ...result, user: normalizeUser(result.user) }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Login failed' }
  }
}

export async function register(data: {
  name: string
  email: string
  phone: string
  password: string
}): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
  try {
    const result = await apiRequest<{ user: User; token: string }>('/auth/register', { method: 'POST', body: JSON.stringify(data) })
    return { success: true, ...result, user: normalizeUser(result.user) }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Registration failed' }
  }
}

export type OtpPurpose = 'signup' | 'login'

/** Ask the server to text a 6-digit code. The reply is deliberately generic
 *  (it never says whether the number has an account). */
export async function sendPhoneOtp(data: {
  phone: string
  purpose: OtpPurpose
  name?: string
  email?: string
}): Promise<{ success: boolean; message: string }> {
  try {
    const result = await apiRequest<{ message: string }>('/auth/otp/send', { method: 'POST', body: JSON.stringify(data) })
    return { success: true, message: result.message }
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : 'Unable to send the code.' }
  }
}

/** Ask the server whether this number may be used for the purpose BEFORE Firebase sends an SMS. */
export async function checkPhoneAccount(phone: string, purpose: OtpPurpose): Promise<{ success: boolean; message: string }> {
  try {
    await apiRequest('/auth/phone/check', { method: 'POST', body: JSON.stringify({ phone, purpose }), suppressErrorLog: true })
    return { success: true, message: '' }
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : 'Unable to check this number.' }
  }
}

/** Exchange the Firebase ID token (obtained after the SMS code was confirmed) for a LemonTrip session. */
export async function loginWithFirebasePhone(idToken: string, purpose: OtpPurpose): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
  try {
    const result = await apiRequest<{ user: User; token: string }>('/auth/firebase/phone', { method: 'POST', body: JSON.stringify({ idToken, purpose }) })
    return { success: true, ...result, user: normalizeUser(result.user) }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Verification failed' }
  }
}

/** Check the code. On success the server logs the user in (or creates the
 *  account for purpose "signup") and returns the same { user, token } as /auth/login. */
export async function verifyPhoneOtp(data: {
  phone: string
  code: string
  purpose: OtpPurpose
}): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
  try {
    const result = await apiRequest<{ user: User; token: string }>('/auth/otp/verify', { method: 'POST', body: JSON.stringify(data) })
    return { success: true, ...result, user: normalizeUser(result.user) }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Verification failed' }
  }
}

export async function loginWithGoogle(idToken: string, mode: 'signin' | 'signup' = 'signin'): Promise<{ user: User; token: string }> {
  const result = await apiRequest<{ user: User; token: string }>('/auth/google', {
    method: 'POST',
    body: JSON.stringify({ idToken, mode }),
  })
  return { ...result, user: normalizeUser(result.user) }
}

export async function getCurrentUser(): Promise<User> {
  const result = await apiRequest<{ user: User }>('/auth/me', { suppressErrorLog: true })
  return normalizeUser(result.user)
}

export async function updateProfile(data: { name: string; phone: string }): Promise<User> {
  const result = await apiRequest<{ user: User }>('/auth/me', {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
  return normalizeUser(result.user)
}

export async function forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
  try {
    const result = await apiRequest<{ message: string }>('/auth/forgot-password', {
      method: 'POST', body: JSON.stringify({ email: email.trim().toLowerCase() }),
    })
    return { success: true, message: result.message }
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : 'Unable to request password reset.' }
  }
}

export async function resetPassword(token: string, password: string): Promise<{ success: boolean; message: string }> {
  try {
    const result = await apiRequest<{ message: string }>('/auth/reset-password', {
      method: 'POST', body: JSON.stringify({ token, password }),
    })
    return { success: true, message: result.message }
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : 'Unable to reset password.' }
  }
}

export async function logout(): Promise<{ success: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return { success: true }
}

export async function getSavedTravellers(): Promise<unknown[]> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return [
    {
      id: 'trav1',
      title: 'Mr',
      firstName: 'Rahul',
      lastName: 'Sharma',
      dateOfBirth: '1990-05-15',
      gender: 'Male',
      nationality: 'Indian',
    },
    {
      id: 'trav2',
      title: 'Mrs',
      firstName: 'Priya',
      lastName: 'Sharma',
      dateOfBirth: '1992-08-20',
      gender: 'Female',
      nationality: 'Indian',
    },
  ]
}