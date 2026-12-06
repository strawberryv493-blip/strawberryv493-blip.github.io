import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { articles } from '../data/articles'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'

const EASE = 'transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]'

export function Journal() {
  usePageMeta({
    title: 'Journal — VOID.',
    description:
      'Essays and notes on digital design, motion, process and the details that make experiences feel considered.',
  })

  const [featured, ...rest] = articles

  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Journal"
        title={
          <>
            Notes on design, motion and the <span className="serif italic">in-between.</span>
          </>
        }
        description="Occasional writing about craft, process and the decisions that rarely make it into a case study."
        aside={
          <div className="flex items-center justify-between gap-6 text-[11px] uppercase tracking-[0.1em] text-muted">
            <span>Essays &amp; notes</span>
            <span>{String(articles.length).padStart(2, '0')} entries</span>
          </div>
        }
      />

      <section className="pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-24" aria-label="Article index">
        <div className="container-void">
          {featured && (
            <Reveal y={30}>
              <article>
                <Link to={`/journal/${featured.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="relative overflow-hidden rounded-[1.35rem] lg:col-span-7">
                    <div className="aspect-[4/3] lg:aspect-[16/11]">
                      <img
                        src={featured.cover}
                        alt={featured.coverAlt}
                        width={1200}
                        height={800}
                        loading="eager"
                        decoding="async"
                        className={`h-full w-full object-cover ${EASE} group-hover:scale-[1.025]`}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-ink opacity-100 shadow-sm backdrop-blur-md transition-all duration-500 group-hover:bg-white md:opacity-0 md:group-hover:opacity-100"
                    >
                      <ArrowUpRight size={17} strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="rounded-full border border-hairline bg-white px-3 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-ink/60">
                          Latest
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                          {featured.category}
                        </span>
                        <span className="text-[11px] text-muted/60">/</span>
                        <time dateTime={featured.date} className="text-[11px] text-muted">
                          {featured.displayDate}
                        </time>
                      </div>

                      <h2 className="display-tight mt-7 max-w-[12ch] text-[clamp(2.4rem,4.5vw,4.2rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                        {featured.title}
                      </h2>
                      <p className="mt-5 max-w-[42ch] text-pretty text-[14px] leading-[1.75] text-muted sm:text-[15px]">
                        {featured.excerpt}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
                      <span className="text-[11px] uppercase tracking-[0.1em] text-muted">
                        {featured.readTime}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[12px] font-medium text-ink">
                        Read essay
                        <ArrowRight
                          size={14}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className={`transition-transform ${EASE} group-hover:translate-x-1`}
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            </Reveal>
          )}

          <div className="mt-20 lg:mt-28">
            <Reveal className="flex items-center justify-between border-t border-hairline pt-5">
              <p className="eyebrow">More entries</p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-muted">
                {String(rest.length).padStart(2, '0')} notes
              </p>
            </Reveal>

            <div>
              {rest.map((article, index) => (
                <Reveal key={article.slug} delay={index * 0.05}>
                  <article>
                    <Link
                      to={`/journal/${article.slug}`}
                      className="group grid gap-5 border-b border-hairline py-7 sm:grid-cols-[10rem_1fr_auto] sm:items-center sm:gap-8 sm:py-8 lg:grid-cols-[13rem_1fr_auto]"
                    >
                      <div className="overflow-hidden rounded-xl">
                        <div className="aspect-[3/2]">
                          <img
                            src={article.cover}
                            alt={article.coverAlt}
                            width={1200}
                            height={800}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover ${EASE} group-hover:scale-[1.04]`}
                          />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
                          <span>{article.category}</span>
                          <span className="h-[3px] w-[3px] rounded-full bg-ink/20" aria-hidden="true" />
                          <time dateTime={article.date}>{article.displayDate}</time>
                          <span className="hidden text-muted/50 sm:inline">/ {article.readTime}</span>
                        </div>
                        <h3 className="mt-3 text-[1.4rem] font-medium leading-[1.2] tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 sm:text-[1.65rem]">
                          {article.title}
                        </h3>
                        <p className="mt-2.5 max-w-[58ch] text-pretty text-[12px] leading-[1.65] text-muted sm:text-[13px]">
                          {article.excerpt}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-300 group-hover:border-ink/25 group-hover:bg-white sm:flex"
                      >
                        <ArrowUpRight size={16} strokeWidth={1.6} />
                      </span>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-14 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[44ch] text-[13px] leading-[1.7] text-muted">
              Writing is part of the practice. If something here sparks a thought, I’d like to hear
              it.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="link-line inline-flex items-center gap-1.5 text-[12px] font-medium text-ink"
            >
              Send a note
              <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
