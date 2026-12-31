import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

type CountProps = {
  value: number
  /** Digits after the decimal point. */
  decimals?: number
  /** Seconds the count-up takes. */
  duration?: number
}

/**
 * A number that counts up from zero the first time it scrolls into view.
 * Screen readers only get the final value, never the in-between numbers.
 */
export function Count({ value, decimals = 0, duration = 1.6 }: CountProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView || reducedMotion) return
    // Write the text straight to the DOM so React doesn't re-render 60 times a second
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = formatNumber(latest, decimals)
      },
    })
    return () => controls.stop()
  }, [inView, reducedMotion, value, decimals, duration])

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {formatNumber(reducedMotion ? value : 0, decimals)}
      </span>
      <span className="visually-hidden">{formatNumber(value, decimals)}</span>
    </>
  )
}

function formatNumber(value: number, decimals = 0) {
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}
