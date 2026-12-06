import { useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useScrollTimelineSupport } from '../hooks/useScrollTimeline'
import { cn } from '../lib/cn'

interface ScrollCardProps {
  children: ReactNode
  className?: string
}

/**
 * Scroll-progress driven card entrance.
 *
 * Native support: CSS `animation-timeline: view()` only — no JS scroll listener.
 * Unsupported browsers: Framer Motion maps the same scroll progress to
 * transform/opacity. Both paths are reversible.
 */
export function ScrollCard({ children, className }: ScrollCardProps) {
  const nativeScrollTimeline = useScrollTimelineSupport()

  if (nativeScrollTimeline) {
    return <div className={cn('scroll-card-reveal', className)}>{children}</div>
  }

  return <FallbackScrollCard className={className}>{children}</FallbackScrollCard>
}

function FallbackScrollCard({ children, className }: ScrollCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [focused, setFocused] = useState(false)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [42, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.55, 1], [0, 1, 1])

  const style =
    reduceMotion || focused
      ? undefined
      : {
          y,
          opacity,
        }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false)
        }
      }}
    >
      {children}
    </motion.div>
  )
}

interface ScrollMaskProps {
  children: ReactNode
  className?: string
}

/**
 * A quiet masked heading reveal, tied directly to the heading's view timeline.
 * The native path is pure CSS; only unsupported browsers get a Framer fallback.
 */
export function ScrollMask({ children, className }: ScrollMaskProps) {
  const nativeScrollTimeline = useScrollTimelineSupport()

  if (nativeScrollTimeline) {
    return (
      <div className={cn('overflow-hidden pb-[0.1em] [margin-bottom:-0.1em]', className)}>
        <div className="scroll-mask-reveal">{children}</div>
      </div>
    )
  }

  return <FallbackScrollMask className={className}>{children}</FallbackScrollMask>
}

function FallbackScrollMask({ children, className }: ScrollMaskProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['108%', '0%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.15, 1, 1])

  return (
    <div
      ref={ref}
      className={cn('overflow-hidden pb-[0.1em] [margin-bottom:-0.1em]', className)}
    >
      <motion.div style={reduceMotion ? undefined : { y, opacity }}>{children}</motion.div>
    </div>
  )
}
