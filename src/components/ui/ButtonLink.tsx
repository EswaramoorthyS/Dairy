import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import styles from './Button.module.css'

type ButtonLinkProps = ComponentProps<typeof Link> & {
  /** brass: main action. outline: secondary action on dark backgrounds. pasture: on light backgrounds. */
  variant?: 'brass' | 'outline' | 'pasture'
}

/** A link that looks like a button, for moving to another page. */
export function ButtonLink({ variant = 'brass', className, ...rest }: ButtonLinkProps) {
  return (
    <Link
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
