// ============================================================
// LEMONTRIP — Application Constants
// ============================================================

export const SITE_NAME = 'LemonTrip'
export const SUPPORT_PHONE = '+91 98120 42030'
const supportPhoneDigits = SUPPORT_PHONE.replace(/\D/g, '')
export const SUPPORT_PHONE_HREF = `tel:+${supportPhoneDigits}`
export const SUPPORT_WHATSAPP_URL = `https://wa.me/${supportPhoneDigits}`

export const SITE_TAGLINE = 'Travel smarter. Travel better.'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

// --- Layout ---
export const MAX_CONTENT_WIDTH = '1280px'

// --- Navigation items (top-level) ---
// Icons are intentionally not imported here to keep this file
// framework-agnostic. Header component maps these with icon imports.
export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Explore', href: '/services' },
  { label: 'My Trip', href: '/bookings' },
  { label: 'Wallet', href: '/wallet' },
  { label: 'FAQ', href: '/faq' },
] as const

export const EXPLORE_NAV_GROUPS = [
  {
    label: 'Travel & stays',
    links: [
      { label: 'Flights', href: '/flights' },
      { label: 'Hotels', href: '/hotels' },
      { label: 'Trains', href: '/trains' },
      { label: 'Buses', href: '/buses' },
      { label: 'Cabs', href: '/cabs' },
    ],
  },
  {
    label: 'Plan a trip',
    links: [
      { label: 'Holiday packages', href: '/packages' },
      { label: 'AI trip planner', href: '/trip-planner' },
    ],
  },
  {
    label: 'Travel essentials',
    links: [
      { label: 'Visa services', href: '/visa' },
      { label: 'Offers', href: '/offers' },
      { label: 'Travel stories', href: '/blog' },
    ],
  },
  {
    label: 'Help & support',
    links: [
      { label: 'Contact & help', href: '/contact' },
      { label: 'Travel insurance', href: '/contact' },
    ],
  },
] as const

// --- Footer navigation groups ---
export const FOOTER_NAV = [
  {
    heading: 'Travel',
    links: [
      { label: 'Flights', href: '/flights' },
      { label: 'Hotels', href: '/hotels' },
      { label: 'Buses', href: '/buses' },
      { label: 'Cabs', href: '/cabs' },
      { label: 'Trains', href: '/trains' },
      { label: 'Packages', href: '/packages' },
    ],
  },
  {
    heading: 'Explore & Help',
    links: [
      { label: 'Visa Services', href: '/visa' },
      { label: 'Offers', href: '/offers' },
      { label: 'Blog', href: '/blog' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'My Trip', href: '/bookings' },
      { label: 'Wallet', href: '/wallet' },
      { label: 'Wishlist', href: '/wishlist' },
      { label: 'Login', href: '/login' },
      { label: 'Sign Up', href: '/signup' },
      { label: 'My Profile', href: '/profile' },
      { label: 'Cart', href: '/cart' },
    ],
  },
] as const

// --- Travel module route map (used for breadcrumbs, page titles, etc.) ---
export const ROUTE_LABELS: Record<string, string> = {
  '/': 'Home',
  '/flights': 'Flights',
  '/hotels': 'Hotels',
  '/buses': 'Buses',
  '/cabs': 'Cabs',
  '/trains': 'Trains',
  '/packages': 'Holiday Packages',
  '/visa': 'Visa Services',
  '/cart': 'Cart',
  '/checkout': 'Checkout',
  '/offers': 'Offers',
  '/blog': 'Blog & Travel Guides',
  '/login': 'Login',
  '/signup': 'Sign Up',
  '/profile': 'My Profile',
  '/contact': 'Contact Us',
}
