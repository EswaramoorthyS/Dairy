import { useId, type ReactNode } from 'react'
import styles from './ChoiceGroup.module.css'

export type Choice = {
  value: string
  label: string
  description?: string
  /** A small drawing shown on card-style choices. */
  art?: ReactNode
  disabled?: boolean
}

type BaseProps = {
  /** Set an id when something else links to the group, like an error summary. */
  id?: string
  legend: string
  hint?: string
  error?: string
  name: string
  options: Choice[]
  /** chips: compact pills in a row. cards: larger tiles with art and a description. */
  look?: 'chips' | 'cards'
  className?: string
}

type RadioProps = BaseProps & {
  multiple?: false
  value: string
  onChange: (value: string) => void
}

type CheckboxProps = BaseProps & {
  multiple: true
  value: string[]
  onChange: (value: string[]) => void
}

/**
 * A set of radio buttons (pick one) or checkboxes (pick any), grouped in a
 * fieldset with its legend. Uses real inputs, so keyboard and screen readers work as usual.
 */
export function ChoiceGroup(props: RadioProps | CheckboxProps) {
  const { legend, hint, error, name, options, look = 'chips' } = props
  const generatedId = useId()
  const id = props.id ?? generatedId
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')

  function isChecked(value: string) {
    return props.multiple ? props.value.includes(value) : props.value === value
  }

  function toggle(value: string, checked: boolean) {
    if (props.multiple) {
      props.onChange(
        checked ? [...props.value, value] : props.value.filter((item) => item !== value),
      )
    } else {
      props.onChange(value)
    }
  }

  return (
    <fieldset
      id={props.id}
      tabIndex={props.id ? -1 : undefined}
      className={[styles.group, props.className].filter(Boolean).join(' ')}
      aria-describedby={describedBy || undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend className={styles.legend}>{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      <div className={look === 'cards' ? styles.cards : styles.chips}>
        {options.map((option) => (
          <label
            key={option.value}
            className={styles.option}
            data-disabled={option.disabled ? 'true' : undefined}
          >
            <input
              className={styles.input}
              type={props.multiple ? 'checkbox' : 'radio'}
              name={name}
              value={option.value}
              checked={isChecked(option.value)}
              disabled={option.disabled}
              onChange={(event) => toggle(option.value, event.target.checked)}
            />
            {option.art && <span className={styles.art}>{option.art}</span>}
            <span className={styles.text}>
              <span className={styles.label}>{option.label}</span>
              {option.description && (
                <span className={styles.description}>{option.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </fieldset>
  )
}
