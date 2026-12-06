import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Reveal } from './Reveal'
import { ScrollMask } from './ScrollDriven'

interface SectionHeadingProps {
  eyebrow: string
  index?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  className?: string
  align?: 'between' | 'start'
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  action,
  className,
  align = 'between',
}: SectionHeadingProps) {
  return (
    <div className={cn('w-full', className)}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-ink/20" aria-hidden="true" />
          <span className="eyebrow">{eyebrow}</span>
          {index && <span className="eyebrow text-ink/30">{index}</span>}
        </div>
      </Reveal>

      <div
        className={cn(
          'mt-7 flex flex-col gap-7',
          align === 'between'
            ? 'lg:flex-row lg:items-end lg:justify-between lg:gap-16'
            : 'lg:gap-6',
        )}
      >
        <ScrollMask>
          <h2 className="display-tight max-w-[18ch] text-[clamp(2.35rem,5.4vw,4.75rem)]">{title}</h2>
        </ScrollMask>

        {(description || action) && (
          <Reveal delay={0.14} className="shrink-0 lg:max-w-[24rem]">
            <div className={cn('flex flex-col gap-6', align === 'between' && 'lg:items-end lg:text-right')}>
              {description && (
                <p className="max-w-[36ch] text-pretty text-[15px] leading-[1.65] text-muted sm:text-base">
                  {description}
                </p>
              )}
              {action}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  )
}
