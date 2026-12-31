import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { MilkVan } from '@/components/scene'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import {
  checkPincode,
  deliveryAreas,
  formatPincode,
  pincodeError,
  type PincodeResult,
} from '@/data/subscribe'
import { formatClock } from '@/data/tour'
import forms from './forms.module.css'
import styles from './PincodeCheck.module.css'

type PincodeCheckProps = {
  /** Called with the six digits when the pincode is on a van route. */
  onCovered?: (pincode: string) => void
}

/** "Do you deliver to me?": a pincode check, with the list of van routes beside it. */
export function PincodeCheck({ onCovered }: PincodeCheckProps) {
  const [value, setValue] = useState('')
  const [result, setResult] = useState<PincodeResult>()
  const inputRef = useRef<HTMLInputElement>(null)
  const routesId = useId()
  const error = result ? pincodeError(result) : null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = checkPincode(value)
    setResult(next)
    if (next.status === 'covered') onCovered?.(next.pincode)
    if (pincodeError(next)) inputRef.current?.focus()
  }

  return (
    <div className={styles.check}>
      <div className={styles.main}>
        <form className={`${forms.card} ${styles.form}`} onSubmit={handleSubmit} noValidate>
          <Field label="Your pincode" hint="Six numbers, like 600 020." error={error ?? undefined}>
            {(control) => (
              <input
                {...control}
                ref={inputRef}
                className={`${control.className} ${styles.input}`}
                name="pincode"
                required
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={8}
                value={value}
                onChange={(event) => setValue(event.target.value)}
              />
            )}
          </Field>
          <Button type="submit" className={styles.submit}>
            Check my pincode
          </Button>
        </form>

        {/* Announced when the answer changes */}
        <div aria-live="polite">
          {result?.status === 'covered' && (
            <div className={`${styles.answer} ${styles.yes}`}>
              <MilkVan className={styles.van} animated={false} />
              <div>
                <p className={styles.answerTitle}>
                  Yes, we deliver to {formatPincode(result.pincode)}.
                </p>
                <p>
                  Van <span className={forms.nowrap}>{result.area.van}</span> on the{' '}
                  {result.area.route} route usually reaches you by{' '}
                  {formatClock(result.area.arrivesBy)}. We’ve put your pincode in the plan below.
                </p>
                <Link className={styles.next} to={{ hash: 'plan' }}>
                  Build your milk plan
                </Link>
              </div>
            </div>
          )}
          {result?.status === 'not-covered' && (
            <div className={`${styles.answer} ${styles.no}`}>
              <div>
                <p className={styles.answerTitle}>
                  Our vans don’t reach {formatPincode(result.pincode)} yet.
                </p>
                <p>
                  We add a route each time the herd grows.{' '}
                  <Link to={{ hash: 'contact' }}>Send us a message</Link> and we’ll tell you when we
                  reach you. Until then, the farm shop is open every day, 6 AM to 8 PM.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.routes}>
        <h3 id={routesId} className={styles.routesTitle}>
          Where the vans go
        </h3>
        <ul aria-labelledby={routesId} className={styles.routeList}>
          {deliveryAreas.map((area) => (
            <li
              key={area.route}
              className={styles.route}
              data-match={
                result?.status === 'covered' && result.area.route === area.route
                  ? 'true'
                  : undefined
              }
            >
              <span className={styles.vanId}>{area.van}</span>
              <span className={styles.routeName}>{area.route}</span>
              <span className={styles.pincodes}>
                {area.pincodes.map((pincode, index) => (
                  <span key={pincode} className={styles.pincode}>
                    {formatPincode(pincode)}
                    {index < area.pincodes.length - 1 && ', '}
                  </span>
                ))}
              </span>
              <span className={styles.arrives}>by {formatClock(area.arrivesBy)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
