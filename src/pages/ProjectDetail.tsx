import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AnimatedWords } from '../components/AnimatedLine'
import { Button } from '../components/Button'
import { ParallaxImage } from '../components/ParallaxImage'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { ScrollMask } from '../components/ScrollDriven'
import { SectionHeading } from '../components/SectionHeading'
import { getProjectBySlug, getRelatedProjects } from '../data/projects'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFound } from './NotFound'

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

  usePageMeta({
    title: project ? `${project.title} — Work — VOID.` : 'Project not found — VOID.',
    description: project?.summary,
  })

  if (!project) {
    return <NotFound />
  }

  const relatedProjects = getRelatedProjects(project)
  const details = [
    { label: 'Client', value: project.client },
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.duration },
    { label: 'Year', value: project.year },
  ]

  return (
    <article>
      <header className="pt-[7.5rem] sm:pt-[9rem] lg:pt-[11rem]">
        <div className="container-void">
          <Reveal>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              All projects
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="rounded-full border border-hairline bg-white/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-ink/65">
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    {project.year}
                  </span>
                </div>
              </Reveal>

              <h1 className="display-tight mt-7 max-w-full break-words text-[clamp(3.5rem,9vw,8.8rem)]">
                <span className="sr-only">{project.title}</span>
                <AnimatedWords text={project.title} delay={0.08} />
              </h1>

              <Reveal delay={0.14}>
                <p className="mt-6 max-w-[44ch] text-pretty text-[16px] leading-[1.6] text-muted sm:text-[18px]">
                  {project.subtitle}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-4 lg:self-end">
              <Reveal delay={0.2}>
                <dl className="border-t border-hairline">
                  {details.map((detail) => (
                    <div
                      key={detail.label}
                      className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-hairline py-3.5"
                    >
                      <dt className="text-[10px] uppercase tracking-[0.1em] text-muted">{detail.label}</dt>
                      <dd className="break-words text-right text-[12px] font-medium text-ink/80">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      <Reveal className="container-void mt-12 sm:mt-16 lg:mt-20" y={30}>
        <figure>
          <ParallaxImage
            src={project.cover}
            alt={project.coverAlt}
            width={1600}
            height={1200}
            priority
            className="aspect-[4/3] rounded-[1.5rem] sm:aspect-[16/10] lg:rounded-[2rem]"
          />
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5 text-[10px] uppercase tracking-[0.1em] text-muted">
            <span>{project.title} — {project.category}</span>
            <span>Selected work / {project.year}</span>
          </figcaption>
        </figure>
      </Reveal>

      <section className="section-space" aria-label="Project overview">
        <div className="container-void">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-3">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="eyebrow">Overview</p>
                  <p className="mt-5 max-w-[26ch] text-[13px] leading-[1.7] text-muted">
                    A {project.category.toLowerCase()} project for {project.client}, completed in{' '}
                    {project.duration.toLowerCase()}.
                  </p>
                  <div className="mt-7 border-t border-hairline pt-5">
                    <p className="eyebrow">Discipline</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 5).map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-hairline bg-white px-2.5 py-1 text-[10px] font-medium text-ink/60"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <p className="text-pretty text-[clamp(1.4rem,2.4vw,2.05rem)] font-medium leading-[1.4] tracking-[-0.03em] text-ink">
                  {project.intro}
                </p>
              </Reveal>

              <div className="mt-14 grid gap-12 sm:mt-16">
                <Reveal>
                  <div className="grid gap-5 border-t border-hairline pt-7 sm:grid-cols-[8rem_1fr] sm:gap-8">
                    <h2 className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                      Background
                    </h2>
                    <p className="reading !text-[15px] !leading-[1.8] sm:!text-[16px]">
                      {project.challenge}
                    </p>
                  </div>
                </Reveal>

                <Reveal>
                  <div className="grid gap-5 border-t border-hairline pt-7 sm:grid-cols-[8rem_1fr] sm:gap-8">
                    <h2 className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                      Design goals
                    </h2>
                    <ol className="space-y-0">
                      {project.goals.map((goal, index) => (
                        <li
                          key={goal}
                          className="group flex items-start gap-5 border-b border-hairline py-5 first:pt-0"
                        >
                          <span className="mt-0.5 font-mono text-[10px] text-muted/60">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="max-w-[48ch] text-[15px] leading-[1.65] text-ink/80">
                            {goal}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-white/60" aria-label="Creative process">
        <div className="container-void section-space">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 bg-ink/20" aria-hidden="true" />
                  <span className="eyebrow">The process</span>
                </div>
                <ScrollMask>
                  <h2 className="display-tight mt-6 max-w-[14ch] text-[clamp(2.4rem,5vw,4.5rem)]">
                    From question to <span className="serif italic">form.</span>
                  </h2>
                </ScrollMask>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-[32ch] text-pretty text-[13px] leading-[1.7] text-muted">
                A project is a sequence of small decisions. These were the ones that shaped the
                final result.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
            {project.process.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <div className="flex h-full flex-col rounded-[1.5rem] border border-hairline bg-canvas p-7">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-muted/60">
                    {step.number}
                  </span>
                  <h3 className="display-tight mt-12 text-[1.65rem] sm:text-[1.8rem]">{step.title}</h3>
                  <p className="mt-3 text-pretty text-[13px] leading-[1.72] text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night text-white" aria-label="Outcome and credits">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(ellipse at 75% 15%, rgba(0,113,227,0.2), transparent 46%)',
          }}
          aria-hidden="true"
        />
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
        <div className="container-void section-space relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 bg-white/20" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    The outcome
                  </span>
                </div>
                <ScrollMask>
                  <h2 className="display-tight mt-7 max-w-[15ch] text-[clamp(2.4rem,5vw,4.4rem)] text-white">
                    What stayed <span className="serif italic">with people.</span>
                  </h2>
                </ScrollMask>
                <p className="mt-7 max-w-[52ch] text-pretty text-[15px] leading-[1.8] text-white/55">
                  {project.outcome}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-10">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                    Technology &amp; tools
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/65"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={0.12}>
                <dl className="border-t border-white/12">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border-b border-white/12 py-6 first:pt-0 last:pb-0"
                    >
                      <dt className="sr-only">{metric.label}</dt>
                      <dd>
                        <span className="display-tight block text-[clamp(2.4rem,4.4vw,3.6rem)] text-white">
                          {metric.value}
                        </span>
                        <span className="mt-1 block text-[10px] uppercase tracking-[0.1em] text-white/40">
                          {metric.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space" aria-label="Related projects">
        <div className="container-void">
          <SectionHeading
            eyebrow="Next"
            title={
              <>
                More <span className="serif italic">selected work.</span>
              </>
            }
            description="Different problems, same approach. Explore another side of the practice."
            action={
              <Button to="/projects" variant="secondary" size="sm" arrow>
                View all projects
              </Button>
            }
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-16">
            {relatedProjects.map((related) => (
              <div key={related.slug}>
                <ProjectCard project={related} compact />
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center lg:mt-24">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={13}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to all projects
            </Link>
            <Button to="/contact" variant="primary" size="md" arrow>
              Start a project
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline">
        <div className="container-void py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">© {profile.copyrightYear} VOID.</p>
            <a
              href={`mailto:${profile.email}`}
              className="link-line inline-flex items-center gap-1.5 text-[12px] font-medium text-muted"
            >
              {profile.email}
              <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </article>
  )
}
