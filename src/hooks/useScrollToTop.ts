import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Restores the expected scroll position on route changes. Pages always open at
 * the top; in-page anchor links retain their native smooth-scroll behaviour.
 */
export function useScrollToTop(): void {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
}
