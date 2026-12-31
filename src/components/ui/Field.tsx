import { useId, type ReactNode } from 'react'
import styles from './Field.module.css'

/** Props to spread on the form control inside a Field. */
export type ControlProps = {
  id: string
  className: string
  'aria-describedby'?: string
  'aria-invalid'?: true
}

type FieldProps = {
  /** Set an id when something else links to the control, like an error summary. */
  id?: string
  label: string
  hint?: string
  error?: string
  className?: string
  /** Render the control (input, select or textarea) with the props given. */
  children: (control: ControlProps) => ReactNode
}

/**
 * A labelled form field with an optional hint and error message.
 * The control is linked to both, so screen readers read them with it.
 */
export function Field({ id: givenId, label, hint, error, className, children }: FieldProps) {
  const generatedId = useId()
  const id = givenId ?? generatedId
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ')

  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {children({
        id,
        className: styles.control,
        'aria-describedby': describedBy || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}
