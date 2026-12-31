import { useId } from 'react'

/**
 * A unique id that is safe inside SVG url(#id) references.
 * React's useId can contain characters like ':' or '«', so they are stripped.
 */
export function useSvgId(prefix: string) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
}
