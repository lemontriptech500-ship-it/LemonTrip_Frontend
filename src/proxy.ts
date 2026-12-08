import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const protectedPaths = ['/profile', '/checkout', '/bookings', '/wallet']

export function proxy(request: NextRequest) {
  const isProtected = protectedPaths.some((path) =>
    request.nextUrl.pathname === path || request.nextUrl.pathname.startsWith(`${path}/`),
  )

  if (!isProtected || request.cookies.has('lemontrip-session')) {
    return NextResponse.next()
  }

  // Logged-out visit to a protected page: go to the home page and open the
  // sign-in pop-up there (see AuthModalLauncher). The user lands back on the
  // requested page after signing in.
  const homeUrl = new URL('/', request.url)
  homeUrl.searchParams.set('auth', 'signin')
  homeUrl.searchParams.set('callbackUrl', `${request.nextUrl.pathname}${request.nextUrl.search}`)
  return NextResponse.redirect(homeUrl)
}

export const config = {
  matcher: ['/profile/:path*', '/checkout/:path*', '/bookings/:path*', '/wallet/:path*'],
}