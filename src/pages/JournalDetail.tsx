import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ParallaxImage } from '../components/ParallaxImage'
import { Reveal } from '../components/Reveal'
import { getAdjacentArticles, getArticleBySlug, type ArticleBlock } from '../data/articles'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFound } from './NotFound'

function renderBlock(block: ArticleBlock, index: number) {
  if (block.type === 'heading') {
    const Heading = block.level === 3 ? 'h3' : 'h2'
    return (
      <Heading key={`${block.type}-${index}`} id={`section-${index}`}>
        {block.text}
      </Heading>
    )
  }

  if (block.type === 'quote') {
    return (
      <blockquote key={`${block.type}-${index}`}>
        <p>{block.text}</p>
        {block.attribution && (
          <footer className="mt-5 font-sans text-[11px] not-italic uppercase tracking-[0.1em] text-muted">
            — {block.attribution}
          </footer>
        )}
      </blockquote>
    )
  }

  if (block.type === 'list') {
    return (
      <ul key={`${block.type}-${index}`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }

  return <p key={`${block.type}-${index}`}>{block.text}</p>
}

export function JournalDetail() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticleBySlug(slug) : undefined

  usePageMeta({
    title: article ? `${article.title} — Journal — VOID.` : 'Article not found — VOID.',
    description: article?.excerpt,
  })

  if (!article) {
    return <NotFound />
  }

  const { previous, next } = getAdjacentArticles(article)
  const sections = article.body
    .map((block, index) => ({ block, index }))
    .filter(
      (entry): entry is { block: Extract<ArticleBlock, { type: 'heading' }>; index: number } =>
        entry.block.type === 'heading',
    )

  return (
    <article>
      <header className="pt-[7.5rem] sm:pt-[9rem] lg:pt-[11rem]">
        <div className="container-void">
          <Reveal>
            <Link
              to="/journal"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              All notes
            </Link>
          </Reveal>

          <div className="mt-10 max-w-[58rem] lg:mt-14">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-muted">
                <span className="rounded-full border border-hairline bg-white px-3 py-1 text-ink/60">
                  {article.category}
                </span>
                <span className="h-[3px] w-[3px] rounded-full bg-ink/20" aria-hidden="true" />
                <time dateTime={article.date}>{article.displayDate}</time>
                <span className="text-muted/50">/</span>
                <span>{article.readTime}</span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="display-tight mt-7 text-[clamp(2.8rem,6.4vw,6rem)]">{article.title}</h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[46ch] text-pretty text-[16px] leading-[1.65] text-muted sm:text-[18px]">
                {article.excerpt}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-hairline pt-5 text-[11px] text-muted">
                <span>
                  Written by <span className="font-medium text-ink">{profile.name}</span>
                </span>
                <span className="text-muted/50">—</span>
                <span>{profile.role}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <Reveal className="container-void mt-10 sm:mt-14" y={28}>
        <ParallaxImage
          src={article.cover}
          alt={article.coverAlt}
          width={1200}
          height={800}
          priority
          className="aspect-[4/3] rounded-[1.5rem] sm:aspect-[2/1] lg:rounded-[2rem]"
        />
      </Reveal>

      <section className="section-space" aria-label="Article">
        <div className="container-void">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <div>
                    <p className="eyebrow">In this note</p>
                    <nav aria-label="Article sections" className="mt-4">
                      <ol className="space-y-2.5">
                        {sections.map((section, index) => (
                          <li key={`${section.block.text}-${index}`}>
                            <a
                              href={`#section-${section.index}`}
                              className="group flex items-start gap-2 text-[12px] leading-[1.5] text-muted transition-colors hover:text-ink"
                            >
                              <span className="mt-[0.55em] h-[3px] w-[3px] shrink-0 rounded-full bg-ink/20 transition-colors group-hover:bg-accent" />
                              {section.block.text}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>

                    <dl className="mt-8 border-t border-hairline pt-5">
                      <div className="flex items-center justify-between gap-4 py-2">
                        <dt className="text-[10px] uppercase tracking-[0.1em] text-muted">Published</dt>
                        <dd className="text-[11px] font-medium">{article.displayDate}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-2">
                        <dt className="text-[10px] uppercase tracking-[0.1em] text-muted">Category</dt>
                        <dd className="text-[11px] font-medium">{article.category}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4 py-2">
                        <dt className="text-[10px] uppercase tracking-[0.1em] text-muted">Reading</dt>
                        <dd className="text-[11px] font-medium">{article.readTime}</dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              </div>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <div className="reading">
                  {article.body.map((block, index) => renderBlock(block, index))}
                </div>
              </Reveal>

              <Reveal className="mt-16">
                <div className="flex items-center justify-between gap-6 border-t border-hairline pt-6">
                  <p className="text-[11px] uppercase tracking-[0.1em] text-muted">
                    Written in Taipei
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    VOID. / {article.date.slice(0, 4)}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-white/60" aria-label="Continue reading">
        <div className="container-void py-12 sm:py-16">
          <div className="grid gap-4 md:grid-cols-2">
            {previous ? (
              <Link
                to={`/journal/${previous.slug}`}
                className="group flex flex-col justify-between gap-8 rounded-[1.5rem] border border-hairline bg-canvas p-6 transition-colors hover:border-ink/20 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow">Previous note</span>
                  <ArrowLeft
                    size={14}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-muted transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </div>
                <div>
                  <h2 className="max-w-[26ch] text-[1.3rem] font-medium leading-[1.25] tracking-[-0.025em] sm:text-[1.5rem]">
                    {previous.title}
                  </h2>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-muted">
                    {previous.category} / {previous.displayDate}
                  </p>
                </div>
              </Link>
            ) : (
              <Link
                to="/journal"
                className="group flex flex-col justify-between gap-8 rounded-[1.5rem] border border-hairline bg-canvas p-6 transition-colors hover:border-ink/20 sm:p-8"
              >
                <span className="eyebrow">The journal</span>
                <div>
                  <h2 className="text-[1.5rem] font-medium leading-[1.25] tracking-[-0.025em]">
                    Browse all notes.
                  </h2>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-muted">
                    Essays, craft &amp; process
                  </p>
                </div>
              </Link>
            )}

            {next ? (
              <Link
                to={`/journal/${next.slug}`}
                className="group flex flex-col justify-between gap-8 rounded-[1.5rem] border border-hairline bg-canvas p-6 transition-colors hover:border-ink/20 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow">Next note</span>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-muted transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
                <div>
                  <h2 className="max-w-[26ch] text-[1.3rem] font-medium leading-[1.25] tracking-[-0.025em] sm:text-[1.5rem]">
                    {next.title}
                  </h2>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-muted">
                    {next.category} / {next.displayDate}
                  </p>
                </div>
              </Link>
            ) : (
              <Link
                to="/contact"
                className="group flex flex-col justify-between gap-8 rounded-[1.5rem] border border-hairline bg-canvas p-6 transition-colors hover:border-ink/20 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow">Continue</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                <div>
                  <h2 className="text-[1.5rem] font-medium leading-[1.25] tracking-[-0.025em]">
                    Start a conversation.
                  </h2>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-muted">
                    New projects &amp; collaborations
                  </p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>
    </article>
  )
}
