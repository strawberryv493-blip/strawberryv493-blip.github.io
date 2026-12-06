import { ArrowUp, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { navigation, profile, socials } from '../data/profile'
import { BrandMark } from './BrandMark'
import { SocialIcon } from './SocialIcon'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function Footer() {
  const reduceMotion = useReducedMotion()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-hairline bg-canvas">
      <div className="container-void pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <BrandMark className="text-[clamp(2rem,4vw,3.3rem)]" />
            <p className="mt-5 max-w-[30ch] text-pretty text-[15px] leading-[1.65] text-muted">
              {profile.tagline}
            </p>
            <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-white/60 py-2 pl-3 pr-4">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="availability-dot absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="text-[11px] font-medium text-ink/70">{profile.availability}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <p className="eyebrow">Index</p>
              <ul className="mt-5 space-y-3">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="link-line text-[13px] font-medium text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-5 space-y-3">
                {socials.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-line inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
                    >
                      <SocialIcon name={social.key} size={13} />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow">Contact</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-accent"
              >
                <Mail size={14} strokeWidth={1.7} aria-hidden="true" />
                {profile.email}
              </a>
              <p className="mt-4 max-w-[22ch] text-[12px] leading-[1.65] text-muted">
                {profile.location} — {profile.timezone}
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-ink"
              >
                Start a project
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-hairline py-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.copyrightYear} {profile.brand}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>Designed &amp; built in Taipei</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 font-medium text-ink transition-opacity hover:opacity-60"
            >
              Back to top
              <ArrowUp
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <p className="display translate-y-[0.12em] px-5 text-[clamp(7rem,24vw,24rem)] leading-[0.7] tracking-[-0.08em] text-ink/[0.055] sm:px-8 lg:px-12">
          VOID<span className="text-accent/20">.</span>
        </p>
      </motion.div>
    </footer>
  )
}
