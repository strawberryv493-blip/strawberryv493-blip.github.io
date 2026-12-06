import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '../components/Button'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFound() {
  usePageMeta({
    title: '404 — Page not found — VOID.',
    description: 'The page you were looking for could not be found.',
  })

  const location = useLocation()

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-height)+5rem)]">
      <div
        className="fine-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_45%,black_5%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,113,227,0.08),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="container-void relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="eyebrow">Error 404</p>
            <h1 className="display-tight mt-7 text-[clamp(4rem,12vw,11rem)] leading-[0.82]">
              NOTHING
              <br />
              <span className="serif italic">here.</span>
            </h1>
            <p className="mt-8 max-w-[42ch] text-pretty text-[15px] leading-[1.7] text-muted sm:text-base">
              The page you were looking for may have moved, or it never existed in the first place.
              There is still plenty to see.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/" variant="primary" size="lg" arrow>
                Return home
              </Button>
              <Button to="/projects" variant="secondary" size="lg">
                View projects
              </Button>
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-10 lg:self-end">
            <div className="border-t border-hairline pt-5">
              <p className="eyebrow">Requested path</p>
              <p className="mt-2 break-all font-mono text-[11px] leading-[1.6] text-muted">
                {location.pathname}
              </p>
              <Link
                to="/contact"
                className="link-line mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink"
              >
                Report a broken link
                <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <Link
                to="/journal"
                className="mt-4 flex items-center gap-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft size={12} strokeWidth={1.8} aria-hidden="true" />
                Read the journal instead
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
