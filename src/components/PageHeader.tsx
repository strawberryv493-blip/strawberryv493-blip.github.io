import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Reveal } from './Reveal'

interface PageHeaderProps {
  index: string
  eyebrow: string
  title: ReactNode
  description: string
  aside?: ReactNode
  className?: string
}

export function PageHeader({ index, eyebrow, title, description, aside, className }: PageHeaderProps) {
  return (
    <header className={cn('relative pt-[8.5rem] sm:pt-[10rem] lg:pt-[12.5rem]', className)}>
      <div className="container-void">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
            <span className="eyebrow">{eyebrow}</span>
            <span className="eyebrow text-ink/30">/ {index}</span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0.05} className="lg:col-span-9">
            <h1 className="display-tight max-w-[14ch] text-[clamp(3.15rem,7.6vw,7.7rem)]">{title}</h1>
          </Reveal>

          <Reveal delay={0.16} className="self-end lg:col-span-3 lg:pb-1">
            <div className="max-w-[34ch] border-t border-hairline pt-5">
              <p className="text-pretty text-[15px] leading-[1.68] text-muted sm:text-base">{description}</p>
              {aside && <div className="mt-5">{aside}</div>}
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  )
}
