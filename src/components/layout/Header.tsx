'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Heart, Search } from 'lucide-react'
import { Container } from '@/components/ui'
import { SITE_NAME } from '@/constants'
import { getPageHeaderVariant, hasOverlayHeader } from '@/constants/pageHeaders'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { DesktopNavigation } from './DesktopNavigation'
import { MobileNavigation } from './MobileNavigation'
import { AccountEntry } from './AccountEntry'
import { AuthModal } from '@/components/auth/AuthModal'
import { AuthModalLauncher } from '@/components/auth/AuthModalLauncher'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const overlay = getPageHeaderVariant(pathname) !== 'search' && hasOverlayHeader(pathname)
  const { totalItems, hasHydrated } = useCartStore()
  const cartCount = hasHydrated ? totalItems() : 0
  const { totalItems: totalWishlistItems, hasHydrated: wishlistHydrated } = useWishlistStore()
  const wishlistCount = wishlistHydrated ? totalWishlistItems() : 0
  const iconClass = 'relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--green-dark)] transition hover:bg-[#eaf4ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)]'

  return <>
    {!overlay && <div className="site-header-spacer print:hidden" aria-hidden="true" />}
    <header className="site-header fixed inset-x-0 top-0 z-50 w-full px-2 pt-2 text-[var(--green-dark)] print:hidden" role="banner">
      <Container className="site-header-utility relative flex items-center justify-between gap-2 rounded-full border border-white/70 bg-white/95 px-3 shadow-[0_8px_24px_-12px_rgba(4,43,29,0.35)] backdrop-blur-md sm:gap-3">
        <Link href="/" className="inline-flex h-10 w-24 shrink-0 items-center rounded-md bg-[var(--green-dark)] p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-2)] sm:w-[116px] xl:w-[132px]" aria-label={`${SITE_NAME} - Go to homepage`}>
          <Image src="/lemontrip_logo_new.png" alt="LemonTrip" width={999} height={378} sizes="(max-width: 639px) 112px, 132px" className="h-full w-full object-contain" priority />
        </Link>
        <DesktopNavigation />
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Link href="/wishlist" aria-label={wishlistCount === 0 ? 'Wishlist' : `Wishlist, ${wishlistCount} saved ${wishlistCount === 1 ? 'item' : 'items'}`} className={cn(iconClass, 'hidden sm:inline-flex')}>
            <span className="relative grid size-9 shrink-0 place-items-center rounded-full">
              <Heart size={20} fill="currentColor" strokeWidth={0} className="text-[#ff786d]" aria-hidden="true" />
              {wishlistCount > 0 && <span aria-hidden="true" className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--yellow)] px-1 text-[10px] font-bold text-[var(--green-dark)]">{wishlistCount > 99 ? '99+' : wishlistCount}</span>}
            </span>
          </Link>
          <Link href="/cart" aria-label={cartCount > 0 ? `Cart, ${cartCount} items` : 'Cart'} className={iconClass}>
            <ShoppingBag size={18} aria-hidden="true" />
            {cartCount > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--yellow)] px-1 text-[10px] font-bold text-[var(--green-dark)]">{cartCount > 99 ? '99+' : cartCount}</span>}
          </Link>
          <Link href="/flights" aria-label="Search flights" className={cn(iconClass, 'hidden sm:inline-flex')}>
            <Search size={18} aria-hidden="true" />
          </Link>
          <AccountEntry />
          <MobileNavigation />
        </div>
      </Container>
    </header>
    <AuthModal />
    <AuthModalLauncher />
  </>
}