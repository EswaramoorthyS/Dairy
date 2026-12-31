import type { ComponentProps } from 'react'
import styles from './Button.module.css'

type ButtonProps = ComponentProps<'button'> & {
  /** brass: main action. outline: secondary action on dark backgrounds. pasture: on light backgrounds. */
  variant?: 'brass' | 'outline' | 'pasture'
}

/** A real <button>, for actions on the page (submit a form, check a code). Looks like ButtonLink. */
export function Button({ variant = 'pasture', type = 'button', className, ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
