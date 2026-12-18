import type { Metadata } from 'next'
import { Lato } from 'next/font/google'
import { AppShell } from '@/components/layout'
import { SITE_NAME } from '@/constants'
import './globals.css'
import ClarityInit from '@/components/ClarityInit'
import { AnalyticsConsent } from '@/components/analytics/AnalyticsConsent'

// ============================================================
// Fonts loaded via next/font for zero-layout-shift.
//  - --font-inter → body text, navigation, buttons and labels
//  - --font-cormorant → display and section headings
// ============================================================

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
})

// ============================================================
// Root Metadata — base SEO for the entire platform.
// Individual pages override title/description via generateMetadata.
// ============================================================
export const metadata: Metadata = {
  metadataBase: new URL('https://lemontrip.in/'),
  icons: {
    icon: [{ url: '/favicon.jpeg', type: 'image/jpeg', sizes: '512x512' }],
    apple: [{ url: '/favicon.jpeg', type: 'image/jpeg', sizes: '512x512' }],
  },
  title: {
    default: 'LemonTrip – Flights, Hotels, Holidays, Buses, Trains & Visa',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Book flights, hotels, holiday packages, buses, train tickets and visa services with LemonTrip.',
  keywords: [
    'travel booking',
    'LemonTrip flights',
    'LemonTrip hotels',
    'LemonTrip holidays',
    'flights',
    'hotels',
    'bus tickets',
    'train tickets',
    'visa services',
    'holiday packages',
    'LemonTrip',
  ],
  authors: [{ name: 'LemonTrip' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://lemontrip.in/',
    siteName: SITE_NAME,
    title: 'LemonTrip – Flights, Hotels, Holidays, Buses, Trains & Visa',
    description:
      'Book flights, hotels, holiday packages, buses, train tickets and visa services with LemonTrip.',
    images: [{ url: 'https://lemontrip.in/og-image.jpg', width: 1200, height: 630, alt: 'LemonTrip - Travel Smarter, Travel Better' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LemonTrip – Flights, Hotels, Holidays, Buses, Trains & Visa',
    description:
      'Book flights, hotels, holiday packages, buses, train tickets and visa services with LemonTrip.',
    images: ['https://lemontrip.in/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

// ============================================================
// Root Layout
// ============================================================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={lato.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <ClarityInit />
        <AnalyticsConsent />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
