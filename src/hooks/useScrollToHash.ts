import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Scrolls to the element named in the URL's #hash once the page has rendered.
 * Needed because inner pages load on demand: when React Router's scroll
 * restoration runs, the target (like #trace) may not be on the page yet.
 *
 * If the target has tabIndex={-1}, it also gets focus, so keyboard and screen
 * reader users carry on reading from there.
 */
export function useScrollToHash() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return
    target.scrollIntoView()
    if (target.getAttribute('tabindex') === '-1') target.focus({ preventScroll: true })
  }, [hash])

  return hash.slice(1)
}
