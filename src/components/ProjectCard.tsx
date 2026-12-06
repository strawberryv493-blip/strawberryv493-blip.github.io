import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { cn } from '../lib/cn'
import { ScrollCard } from './ScrollDriven'

interface ProjectCardProps {
  project: Project
  priority?: boolean
  className?: string
  compact?: boolean
}

export function ProjectCard({ project, priority = false, className, compact = false }: ProjectCardProps) {
  return (
    <ScrollCard className={cn('group relative', className)}>
      <article>
        <Link to={`/projects/${project.slug}`} className="block rounded-[1.5rem] focus-visible:outline-offset-[6px]">
          <div className="relative overflow-hidden rounded-[1.35rem] bg-[#e7e7ec]">
            <div className={cn('relative', compact ? 'aspect-[5/4]' : 'aspect-[4/3]')}>
              <img
                src={project.cover}
                alt={project.coverAlt}
                width={1600}
                height={1200}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.11] via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />

              <span className="absolute left-4 top-4 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white/80 px-2 font-mono text-[10px] tracking-[0.08em] text-ink/70 backdrop-blur-md">
                {project.index}
              </span>

              <span
                aria-hidden="true"
                className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white/85 text-ink opacity-100 shadow-sm backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:bg-white md:opacity-0 md:group-hover:opacity-100"
              >
                <ArrowUpRight size={17} strokeWidth={1.6} />
              </span>
            </div>
          </div>

          <div className="px-0.5 pb-1 pt-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
              <span>{project.category}</span>
              <span className="h-[3px] w-[3px] rounded-full bg-ink/20" aria-hidden="true" />
              <span>{project.year}</span>
            </div>

            <div className="mt-2.5 flex items-start justify-between gap-6">
              <h3
                className={cn(
                  'display-tight transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1',
                  compact ? 'text-[1.65rem] sm:text-[2rem]' : 'text-[2rem] sm:text-[2.45rem]',
                )}
              >
                {project.title}
              </h3>
              <span className="sr-only">View case study</span>
            </div>

            <p className="mt-3 max-w-[44ch] text-pretty text-[14px] leading-[1.65] text-muted sm:text-[15px]">
              {project.summary}
            </p>
          </div>
        </Link>
      </article>
    </ScrollCard>
  )
}
