import type { CSSProperties, ReactNode } from 'react'
import type { IllustrationProps } from './types'

type SceneSvgProps = IllustrationProps & {
  viewBox: string
  children: ReactNode
}

/**
 * The outer <svg> for every farm illustration. Handles:
 * - accessibility: hidden from screen readers unless a label is given
 * - delay: sets --delay, which each drawing's CSS adds to its animations
 * - animated / flip: data attributes picked up by global.css
 */
export function SceneSvg({
  viewBox,
  label,
  className,
  delay = 0,
  animated = true,
  flip = false,
  children,
}: SceneSvgProps) {
  const style = { '--delay': `${-Math.abs(delay)}s` } as CSSProperties

  return (
    <svg
      viewBox={viewBox}
      className={className}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      data-animated={animated}
      data-flip={flip}
    >
      {children}
    </svg>
  )
}
