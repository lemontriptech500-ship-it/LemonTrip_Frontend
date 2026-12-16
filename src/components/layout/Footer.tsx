import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Instagram, Mail, MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/ui'
import { SUPPORT_PHONE, SUPPORT_PHONE_HREF, SUPPORT_WHATSAPP_URL, SITE_NAME, SITE_TAGLINE, FOOTER_NAV } from '@/constants'
import { NewsletterSignup } from './NewsletterSignup'
import { FooterAuthLink } from './FooterAuthLink'
import { CookieSettingsButton } from '@/components/analytics/CookieSettingsButton'

function getAuthLink(href: string): { mode: 'signin' | 'signup'; requireAuth: boolean } | null {
  switch (href) {
    case '/login':
      return { mode: 'signin', requireAuth: false }
    case '/signup':
    case '/register':
      return { mode: 'signup', requireAuth: false }
    case '/profile':
      return { mode: 'signin', requireAuth: true }
    default:
      return null
  }
}

const socials = [
  { href: 'https://www.instagram.com/lemontripofficial?igsi=NWpxNjUwaWo4ODZp', label: 'Instagram', icon: <Instagram size={18} /> },
  { href: 'https://www.facebook.com/61590521547706', label: 'Facebook', icon: <Facebook size={18} /> },
  { href: 'https://whatsapp.com/channel/0029Vb8Tc6EAu3aMISxTov06', label: 'WhatsApp community', icon: <MessageCircle size={18} /> },
  { href: 'mailto:lemontripindia@gmail.com', label: 'Email', icon: <Mail size={18} /> },
]

const linkClass = 'inline-flex text-sm leading-snug text-white/70 transition duration-200 hover:translate-x-1 hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
const headingClass = 'text-[11px] font-bold uppercase tracking-[0.16em] text-[#ffe679]'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#031f18] text-white" role="contentinfo">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(250,211,17,0.08),transparent_32%),radial-gradient(ellipse_at_100%_75%,rgba(35,112,72,0.18),transparent_45%)]" aria-hidden="true" />
      <div className="relative h-px bg-gradient-to-r from-transparent via-[#fad311]/70 to-transparent" aria-hidden="true" />
      <Container className="relative py-12 sm:py-14">
        <div className="grid gap-x-10 gap-y-10 border-b border-white/10 pb-10 lg:grid-cols-12 lg:gap-x-12 lg:pb-12">
          <section className="flex flex-col gap-4 lg:col-span-4" aria-label="About LemonTrip">
            <Link
              href="/"
              className="relative inline-flex h-[62px] w-[248px] max-w-full items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              aria-label={`${SITE_NAME} — Go to homepage`}
            >
              <Image
                src="/lemontrip_logo_new.png"
                alt="Official LemonTrip travel booking logo"
                width={2172}
                height={724}
                sizes="248px"
                className="h-full w-full object-contain object-left"
              />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-white/75">
              {SITE_TAGLINE} Book flights, hotels, and holiday packages with ease.
            </p>
            <div>
              <h2 className={headingClass}>Connect with us</h2>
              <ul className="mt-3 flex flex-wrap gap-2.5" aria-label="Social media">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/85 transition duration-200 hover:-translate-y-0.5 hover:border-[#ffe679] hover:bg-[#ffe679] hover:text-[#01251d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 lg:col-span-8 lg:gap-7">
            {FOOTER_NAV.map((group) => (
              <nav key={group.heading} aria-label={`${group.heading} footer links`}>
                <h2 className={headingClass}>{group.heading}</h2>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {group.links.map((link) => {
                    const auth = getAuthLink(link.href)
                    return (
                      <li key={link.href}>
                        {auth ? (
                          <FooterAuthLink href={link.href} mode={auth.mode} requireAuth={auth.requireAuth}>
                            {link.label}
                          </FooterAuthLink>
                        ) : (
                          <Link href={link.href} className={linkClass}>{link.label}</Link>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>
            ))}

            <address className="not-italic">
              <h2 className={headingClass}>Contact</h2>
              <ul className="mt-4 flex flex-col gap-3.5">
                <li><Link href="/contact" className={linkClass}>Contact us</Link></li>
                <li><a href={SUPPORT_PHONE_HREF} className={linkClass}><Phone size={14} aria-hidden="true" />{SUPPORT_PHONE}</a></li>
                <li><a href="mailto:lemontripindia@gmail.com" className={`${linkClass} break-all`}><Mail size={14} aria-hidden="true" />lemontripindia@gmail.com</a></li>
                <li><a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp us</a></li>
              </ul>
            </address>
          </div>
        </div>

        <div className="py-8 sm:py-9">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.075] to-white/[0.025] px-5 shadow-[0_18px_45px_-32px_rgba(0,0,0,0.7)] sm:px-8">
            <NewsletterSignup />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/70">&copy; {currentYear} {SITE_NAME}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white/70 sm:justify-end">
            <Link href="/privacy" className="transition-colors hover:text-[#ffe679]">Privacy policy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#ffe679]">Terms of service</Link>
            <CookieSettingsButton />
          </div>
        </div>
      </Container>
    </footer>
  )
}