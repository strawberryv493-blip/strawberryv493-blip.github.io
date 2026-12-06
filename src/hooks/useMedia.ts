import { useEffect, useState } from 'react'

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])

  return matches
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}

/**
 * Approximate capability check for progressively reducing the most expensive
 * decorative effects. We deliberately avoid benchmarking or changing layout.
 */
export function useLowPerformanceDevice(): boolean {
  const [lowPerformance, setLowPerformance] = useState(false)

  useEffect(() => {
    const navigatorWithHints = navigator as Navigator & {
      deviceMemory?: number
      hardwareConcurrency?: number
    }
    const cores = navigatorWithHints.hardwareConcurrency ?? 8
    const memory = navigatorWithHints.deviceMemory ?? 8
    setLowPerformance(cores <= 4 || memory <= 4)
  }, [])

  return lowPerformance
}

export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return

    const body = document.body
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
    }
  }, [locked])
}
