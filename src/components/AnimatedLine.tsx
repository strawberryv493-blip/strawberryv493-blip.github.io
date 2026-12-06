import { Fragment } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/cn'

interface AnimatedLineProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  accentLast?: boolean
  play?: boolean
}

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function AnimatedLine({
  text,
  className,
  delay = 0,
  stagger = 0.026,
  accentLast = false,
  play = true,
}: AnimatedLineProps) {
  const reduceMotion = useReducedMotion()
  const characters = Array.from(text)

  return (
    <span className="block overflow-hidden pb-[0.08em] [margin-bottom:-0.08em]">
      <span className={cn('inline-block whitespace-nowrap', className)} aria-hidden="true">
        {characters.map((character, index) => (
          <motion.span
            // Character order is stable for a given line.
            key={`${character}-${index}`}
            className={cn(
              'inline-block will-change-transform',
              accentLast && index === characters.length - 1 && 'text-accent',
            )}
            initial={reduceMotion || !play ? false : { y: '112%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: delay + index * stagger,
              ease: EASE,
            }}
          >
            {character === ' ' ? '\u00A0' : character}
          </motion.span>
        ))}
      </span>
    </span>
  )
}

interface AnimatedWordsProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
}

/**
 * Word-level reveal for titles that need to wrap. Each word remains intact for
 * legibility while the browser keeps normal line-break opportunities.
 */
export function AnimatedWords({
  text,
  className,
  delay = 0,
  stagger = 0.055,
}: AnimatedWordsProps) {
  const reduceMotion = useReducedMotion()
  const words = text.split(' ')

  return (
    <span className={cn('block break-words', className)} aria-hidden="true">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            className="inline-block max-w-full"
            initial={reduceMotion ? false : { y: 26, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{
              duration: 0.8,
              delay: delay + index * stagger,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
