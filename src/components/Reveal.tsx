import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  blur?: number
  once?: boolean
  amount?: number
}

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  blur = 5,
  once = true,
  amount = 0.18,
}: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, amount }}
      transition={{
        duration: 0.85,
        delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  )
}
