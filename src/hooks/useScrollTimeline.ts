import { useMemo } from 'react'

let cachedSupport: boolean | null = null

/**
 * Native scroll-driven animations are the preferred path. When either the
 * `view()` or `scroll()` timeline API is unavailable, components switch to a
 * Framer Motion scroll-progress fallback.
 */
export function supportsNativeScrollTimeline(): boolean {
  if (cachedSupport !== null) return cachedSupport

  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') {
    cachedSupport = false
    return cachedSupport
  }

  cachedSupport =
    CSS.supports('animation-timeline', 'view()') &&
    CSS.supports('animation-timeline', 'scroll()') &&
    CSS.supports('animation-range', 'entry 0% cover 40%')

  return cachedSupport
}

export function useScrollTimelineSupport(): boolean {
  return useMemo(() => supportsNativeScrollTimeline(), [])
}
