import { useEffect, useState, type RefObject } from 'react'

/**
 * The element's width in CSS pixels, kept up to date with a ResizeObserver.
 * Returns the fallback until the first measurement (and in tests, where
 * nothing is laid out).
 */
export function useElementWidth(ref: RefObject<HTMLElement | null>, fallback: number) {
  const [width, setWidth] = useState(fallback)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    // The observer also reports the starting size as soon as it begins watching
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width)
      if (next > 0) setWidth(next)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return width
}
