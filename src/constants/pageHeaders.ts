/** Shared route rules keep the navigation and page banners in sync. */
const searchPages = new Set(['/flights', '/hotels', '/trains', '/buses', '/cabs', '/packages', '/visa'])

export function getPageHeaderVariant(pathname: string) {
  if (searchPages.has(pathname)) return 'search'
  return 'compact'
}

export function hasOverlayHeader(pathname: string) {
  return pathname === '/' || searchPages.has(pathname)
}

const sectionLabels: Record<string, string> = {
  flights: 'Flights', hotels: 'Hotels', trains: 'Trains', buses: 'Buses', cabs: 'Cabs',
  packages: 'Holidays', offers: 'Offers', blog: 'Travel stories', visa: 'Visa',
  services: 'Services', contact: 'Contact', profile: 'My profile',
  wallet: 'My wallet', bookings: 'My bookings', cart: 'Your cart',
  wishlist: 'Wishlist', privacy: 'Privacy policy', terms: 'Terms of service',
  'trip-planner': 'AI Trip Planner',
}

export function getPageBreadcrumb(pathname: string) {
  const [section, detail] = pathname.split('/').filter(Boolean)
  return { label: sectionLabels[section] || 'LemonTrip', href: `/${section}`, nested: Boolean(detail) }
}
