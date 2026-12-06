import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigation, profile, socials } from '../data/profile'
import { useLockBodyScroll } from '../hooks/useMedia'
import { cn } from '../lib/cn'
import { BrandMark } from './BrandMark'
import { Button } from './Button'
import { SocialIcon } from './SocialIcon'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useLockBodyScroll(mobileOpen)

  const closeMobileMenu = useCallback(() => setMobileOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled && !mobileOpen
            ? 'border-black/[0.065] bg-canvas/90 backdrop-blur-xl supports-[backdrop-filter]:bg-canvas/85'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="container-void">
          <div className="flex h-[var(--nav-height)] items-center justify-between">
            <div className="flex items-center gap-8">
              <BrandMark onClick={() => setMobileOpen(false)} />
              <div className="hidden h-3 w-px bg-ink/10 lg:block" aria-hidden="true" />
              <span className="hidden items-center gap-2 lg:flex">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="availability-dot absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="text-[11px] font-medium tracking-[0.01em] text-muted">
                  {profile.availabilityShort}
                </span>
              </span>
            </div>

            <nav className="hidden items-center gap-7 md:flex lg:gap-9" aria-label="Primary">
              {navigation.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'relative py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300',
                      isActive ? 'text-ink' : 'text-muted hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -bottom-0.5 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-accent transition-opacity duration-300',
                          isActive ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <Button to="/contact" variant="primary" size="sm" arrow>
                  Start a project
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="relative flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-ink/[0.05] md:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
              >
                <span className="flex w-[19px] flex-col items-end gap-[5px]" aria-hidden="true">
                  <span className="h-px w-full bg-ink" />
                  <span className="h-px w-[13px] bg-ink" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            key={mobileOpen ? 'open' : 'closed'}
            reduceMotion={Boolean(reduceMotion)}
            onClose={closeMobileMenu}
          />
        )}
      </AnimatePresence>
    </>
  )
}

interface MobileMenuProps {
  onClose: () => void
  reduceMotion: boolean
}

function MobileMenu({ onClose, reduceMotion }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 90)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      previousFocus.current?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      ref={menuRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-canvas"
      initial={reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      animate={reduceMotion ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
      exit={reduceMotion ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: reduceMotion ? 0.15 : 0.7, ease: EASE }}
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.045]" aria-hidden="true" />
      <div className="relative flex min-h-full flex-col">
        <div className="container-void flex h-[var(--nav-height)] shrink-0 items-center justify-between border-b border-hairline">
          <BrandMark onClick={onClose} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-ink/[0.05]"
            aria-label="Close menu"
          >
            <span className="relative block h-[18px] w-[18px]" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-ink" />
              <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-ink" />
            </span>
          </button>
        </div>

        <div className="container-void flex flex-1 flex-col justify-between pb-8 pt-8 sm:pt-12">
          <motion.nav
            aria-label="Mobile primary"
            initial="closed"
            animate="open"
            variants={{
              closed: {},
              open: { transition: { delayChildren: 0.22, staggerChildren: 0.07 } },
            }}
            className="flex flex-col"
          >
            {navigation.map((item, index) => (
              <motion.div
                key={item.href}
                variants={{
                  closed: { opacity: 0, y: 26 },
                  open: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: EASE },
                  },
                }}
              >
                <NavLink
                  to={item.href}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center justify-between border-b border-hairline py-3.5 sm:py-4',
                      isActive ? 'text-ink' : 'text-[#4b4b4e]',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            'font-mono text-[10px] tracking-[0.1em]',
                            isActive ? 'text-accent' : 'text-ink/30',
                          )}
                        >
                          0{index + 1}
                        </span>
                        <span
                          className={cn(
                            'display-tight text-[clamp(2.3rem,9.5vw,4rem)] transition-transform duration-500 group-hover:translate-x-1.5',
                            isActive && 'text-ink',
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      {isActive ? (
                        <span className="mr-1 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight
                          size={19}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className="mr-1 text-ink/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>

          <motion.div
            className="mt-10 flex flex-col gap-7 border-t border-hairline pt-6 sm:mt-14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.5 }}
          >
            <div className="flex flex-col gap-2">
              <span className="eyebrow">New business</span>
              <a
                href={`mailto:${profile.email}`}
                className="link-line w-fit text-[17px] font-medium tracking-[-0.02em]"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
                  >
                    <SocialIcon name={social.key} size={14} />
                    {social.label}
                  </a>
                ))}
              </div>
              <Link
                to="/contact"
                onClick={onClose}
                className="text-[12px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Start a project
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
