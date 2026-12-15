'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { EXPLORE_NAV_GROUPS, NAV_ITEMS } from '@/constants'
import { cn } from '@/lib/utils'

export function DesktopNavigation() {
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const isExploreActive = pathname === '/services' || EXPLORE_NAV_GROUPS.some((group) =>
    group.links.some((link) => isActive(link.href))
  )
  const itemClass = 'shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-2)] xl:px-2.5 xl:text-xs'

  return <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 text-[var(--green-dark)] lg:flex xl:gap-1">
    {NAV_ITEMS.map(({ href, label }) => label === 'Explore' ? (
      <details key={href} className="group relative">
        <summary className={cn(
          itemClass,
          'inline-flex cursor-pointer list-none items-center gap-1 [&::-webkit-details-marker]:hidden',
          isExploreActive ? 'bg-[var(--green-dark)] text-white' : 'text-[var(--green-dark)] hover:bg-[#eaf4ee]',
        )}>
          Explore
          <ChevronDown size={13} aria-hidden="true" className="transition-transform group-open:rotate-180" />
        </summary>
        <div className="absolute left-1/2 top-full z-[70] mt-2 w-[min(38rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-[var(--color-border)] bg-white p-5 text-[var(--green-dark)] shadow-[0_20px_50px_-24px_rgba(4,45,27,0.5)]">
          <Link
            href="/services"
            className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[var(--color-background-soft)] px-3 text-xs font-bold text-[var(--green-dark)] transition-colors hover:bg-[var(--color-accent-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-2)]"
          >
            Explore all services
            <span aria-hidden="true">→</span>
          </Link>
          <div className="grid grid-cols-2 gap-x-6 gap-y-5">
            {EXPLORE_NAV_GROUPS.map((group) => (
              <section key={group.label} aria-label={group.label}>
                <h2 className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                  {group.label}
                </h2>
                <ul className="space-y-0.5">
                  {group.links.map((link) => (
                    <li key={`${link.label}-${link.href}`}>
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
                        className={cn(
                          'flex min-h-9 items-center rounded-lg px-2.5 text-xs font-semibold transition-colors hover:bg-[var(--color-background-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--green-2)]',
                          isActive(link.href) && 'bg-[var(--color-background-soft)] text-[var(--green-2)]',
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </details>
    ) : (
      <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={cn(itemClass, isActive(href) ? 'bg-[var(--green-dark)] text-white' : 'text-[var(--green-dark)] hover:bg-[#eaf4ee]')}>
        {label}
      </Link>
    ))}
  </nav>
}
