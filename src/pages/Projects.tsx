import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { categoryFilters, projects, type ProjectCategory } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { cn } from '../lib/cn'

type FilterValue = (typeof categoryFilters)[number]['value']
type ProjectFilter = FilterValue | ProjectCategory

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All')

  usePageMeta({
    title: 'Projects — VOID.',
    description:
      'Selected projects by VOID across digital experiences, brand identity, creative websites, interactive design and mobile products.',
  })

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Projects"
        title={
          <>
            Work, made with <span className="serif italic">care.</span>
          </>
        }
        description="Six projects across identity, interface, code and experiment. Each one began with a question rather than a template."
        aside={
          <div className="flex items-center justify-between gap-6 text-[11px] uppercase tracking-[0.1em] text-muted">
            <span>2023 — 2026</span>
            <span>{String(projects.length).padStart(2, '0')} projects</span>
          </div>
        }
      />

      <section className="pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20" aria-label="Project index">
        <div className="container-void">
          <div className="sticky top-[calc(var(--nav-height)-1px)] z-30 -mx-5 border-y border-hairline bg-canvas/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            <div className="flex items-center justify-between gap-5">
              <LayoutGroup id="project-filters">
                <div
                  className="no-scrollbar flex items-center gap-1 overflow-x-auto"
                  role="group"
                  aria-label="Filter projects by category"
                >
                  {categoryFilters.map((filter) => {
                    const isActive = activeFilter === filter.value
                    return (
                      <button
                        key={filter.value}
                        type="button"
                        onClick={() => setActiveFilter(filter.value)}
                        aria-pressed={isActive}
                        className={cn(
                          'relative shrink-0 rounded-full px-3.5 py-2 text-[12px] font-medium tracking-[-0.005em] transition-colors duration-300 sm:px-4',
                          isActive ? 'text-white' : 'text-muted hover:bg-ink/[0.04] hover:text-ink',
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-project-filter"
                            className="absolute inset-0 rounded-full bg-ink"
                            transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                          />
                        )}
                        <span className="relative z-10">{filter.label}</span>
                      </button>
                    )
                  })}
                </div>
              </LayoutGroup>

              <p className="hidden shrink-0 text-[10px] uppercase tracking-[0.12em] text-muted sm:block">
                {String(filteredProjects.length).padStart(2, '0')} shown
              </p>
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-x-8 gap-y-14 sm:gap-y-16 md:grid-cols-2 lg:mt-14">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.32, ease: EASE }}
                  className={cn(index % 2 === 1 && 'md:pt-14 lg:pt-20')}
                >
                  <ProjectCard project={project} priority={index < 2} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="border-y border-hairline py-24 text-center">
              <p className="display-tight text-3xl">Nothing here yet.</p>
              <p className="mt-3 text-sm text-muted">Try a different category, or view the full index.</p>
              <Button
                variant="secondary"
                className="mt-7"
                onClick={() => setActiveFilter('All')}
              >
                Show all work
              </Button>
            </div>
          )}

          <Reveal className="mt-16 border-t border-hairline pt-8 lg:mt-24">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[42ch] text-pretty text-[14px] leading-[1.7] text-muted">
                Every project is a collaboration. If the work here resonates, there may be a way to
                make something together.
              </p>
              <Button to="/contact" variant="primary" size="md" arrow>
                Start a project
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-hairline">
        <div className="container-void py-12 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">Selected archive — 2023 / 2026</p>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="link-line inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-muted"
            >
              Back to top
              <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
