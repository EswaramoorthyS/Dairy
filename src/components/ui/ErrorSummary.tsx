import { useId, type MouseEvent, type Ref } from 'react'
import styles from './ErrorSummary.module.css'

type ErrorSummaryProps = {
  title: string
  /** One entry per problem, in the order the fields appear. id is the field to jump to. */
  errors: Array<{ id: string; message: string }>
  ref?: Ref<HTMLDivElement>
}

/**
 * Lists a form's problems at the top, each linking to its field.
 * The form moves focus here after a failed submit, so screen readers read the list.
 */
export function ErrorSummary({ title, errors, ref }: ErrorSummaryProps) {
  const titleId = useId()
  if (errors.length === 0) return null

  // Move focus to the field itself, without adding a #hash to the address bar
  function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    document.getElementById(id)?.focus()
  }

  return (
    <div ref={ref} tabIndex={-1} role="group" aria-labelledby={titleId} className={styles.summary}>
      <h3 id={titleId} className={styles.title}>
        {title}
      </h3>
      <ul className={styles.list}>
        {errors.map((error) => (
          <li key={error.id}>
            <a href={`#${error.id}`} onClick={(event) => jumpTo(event, error.id)}>
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
