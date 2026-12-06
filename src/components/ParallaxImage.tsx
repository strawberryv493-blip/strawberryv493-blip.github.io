import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { cn } from '../lib/cn'

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
  width?: number
  height?: number
}

export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  width = 1600,
  height = 1200,
}: ParallaxImageProps) {
  const container = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <div ref={container} className={cn('relative overflow-hidden bg-[#e9e9ee]', className)}>
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={reduceMotion ? undefined : { y }}
        className={cn(
          'absolute inset-x-0 top-[-6%] h-[112%] w-full object-cover',
          imgClassName,
        )}
      />
    </div>
  )
}
