import { useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Barn, Cow, Worker } from '@/components/scene'
import { Button } from '@/components/ui/Button'
import { ChoiceGroup } from '@/components/ui/ChoiceGroup'
import { ErrorSummary } from '@/components/ui/ErrorSummary'
import { Field } from '@/components/ui/Field'
import {
  formatDay,
  formatPhone,
  formatVisitors,
  fromInputDate,
  MAX_VISITORS,
  normalisePhone,
  startOfDay,
  toInputDate,
  upcomingWeekendDays,
  visitErrors,
  visitSlots,
  type FormErrors,
  type VisitDetails,
} from '@/data/subscribe'
import forms from './forms.module.css'
import styles from './VisitBooking.module.css'

const fieldIds: Record<keyof VisitDetails, string> = {
  day: 'visit-day',
  slot: 'visit-slot',
  adults: 'visit-adults',
  children: 'visit-children',
  name: 'visit-name',
  phone: 'visit-phone',
}

const visitFacts = [
  'Saturdays and Sundays, 7 to 11 AM.',
  'About an hour, walking with one of our herders.',
  'Free. You finish with a glass of milk still cold from the tank.',
  'The calf shed is the favourite with children.',
  'Wear shoes you don’t mind getting muddy.',
]

function countOptions(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/** Book a weekend morning on the farm. Demo only: the booking isn't sent. */
export function VisitBooking() {
  const [days] = useState(() => upcomingWeekendDays(startOfDay(new Date()), 4))
  const firstDetails: VisitDetails = {
    day: toInputDate(days[0]),
    slot: visitSlots[1].id,
    adults: 2,
    children: 0,
    name: '',
    phone: '',
  }
  const [details, setDetails] = useState<VisitDetails>(firstDetails)
  const [errors, setErrors] = useState<FormErrors<keyof VisitDetails>>({})
  const [booked, setBooked] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)

  function edit<Key extends keyof VisitDetails>(key: Key, value: VisitDetails[Key]) {
    setDetails((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      // Changing either number can fix the group size, so clear both
      const keys: Array<keyof VisitDetails> =
        key === 'adults' || key === 'children' ? ['adults', 'children'] : [key]
      if (!keys.some((item) => current[item])) return current
      const next = { ...current }
      keys.forEach((item) => delete next[item])
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = visitErrors(details)
    if (Object.keys(found).length > 0) {
      flushSync(() => setErrors(found))
      summaryRef.current?.focus()
      return
    }
    flushSync(() => setBooked(true))
    doneRef.current?.focus()
  }

  function bookAnother() {
    flushSync(() => {
      setDetails(firstDetails)
      setBooked(false)
    })
    document.getElementById(fieldIds.day)?.focus()
  }

  const errorList = (Object.keys(fieldIds) as Array<keyof VisitDetails>)
    .filter((key) => errors[key])
    .map((key) => ({ id: fieldIds[key], message: errors[key] as string }))
  const day = fromInputDate(details.day)
  const slot = visitSlots.find((item) => item.id === details.slot)
  const phone = normalisePhone(details.phone)

  return (
    <div className={styles.visit}>
      <div className={styles.about}>
        <div className={styles.art}>
          <Barn className={styles.barn} />
          <Worker className={styles.worker} skin={1} />
          <Cow className={styles.cow} coat="jersey" bell />
        </div>
        <ul className={styles.facts}>
          {visitFacts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>

      {booked ? (
        <div className={forms.done}>
          <h3 ref={doneRef} tabIndex={-1} className={forms.doneTitle}>
            You’re booked for {day ? formatDay(day) : 'the weekend'} at {slot?.label}
          </h3>
          <p>
            {formatVisitors(details.adults, details.children)}. Come to the farm shop gate on Farm
            Road ten minutes early, and ask for your herder there.
          </p>
          <p className={forms.doneNote}>
            This is a demo site, so the booking wasn’t sent.
            {phone && ` On the real site, we would text ${formatPhone(phone)} the day before.`}
          </p>
          <Button onClick={bookAnother}>Book another visit</Button>
        </div>
      ) : (
        <form className={forms.card} onSubmit={handleSubmit} noValidate>
          <ErrorSummary ref={summaryRef} title="Fix these to book your visit" errors={errorList} />

          <ChoiceGroup
            id={fieldIds.day}
            legend="Day"
            name="day"
            value={details.day}
            onChange={(value) => edit('day', value)}
            error={errors.day}
            options={days.map((item) => ({ value: toInputDate(item), label: formatDay(item) }))}
          />

          <ChoiceGroup
            id={fieldIds.slot}
            legend="Arrival time"
            name="slot"
            look="cards"
            value={details.slot}
            onChange={(value) => edit('slot', value)}
            error={errors.slot}
            options={visitSlots.map((item) => ({
              value: item.id,
              label: item.label,
              description: item.note,
            }))}
          />

          <div className={forms.pair}>
            <Field id={fieldIds.adults} label="Adults" hint="12 and over." error={errors.adults}>
              {(control) => (
                <select
                  {...control}
                  name="adults"
                  value={details.adults}
                  onChange={(event) => edit('adults', Number(event.target.value))}
                >
                  {countOptions(1, MAX_VISITORS).map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field id={fieldIds.children} label="Children" hint="Under 12." error={errors.children}>
              {(control) => (
                <select
                  {...control}
                  name="children"
                  value={details.children}
                  onChange={(event) => edit('children', Number(event.target.value))}
                >
                  {countOptions(0, MAX_VISITORS - 1).map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>

          <div className={forms.pair}>
            <Field id={fieldIds.name} label="Your name" error={errors.name}>
              {(control) => (
                <input
                  {...control}
                  name="name"
                  required
                  autoComplete="name"
                  value={details.name}
                  onChange={(event) => edit('name', event.target.value)}
                />
              )}
            </Field>
            <Field id={fieldIds.phone} label="Mobile number" error={errors.phone}>
              {(control) => (
                <input
                  {...control}
                  name="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  value={details.phone}
                  onChange={(event) => edit('phone', event.target.value)}
                />
              )}
            </Field>
          </div>

          <div className={forms.actions}>
            <Button type="submit">Book my visit</Button>
            <p className={forms.demo}>Demo site: nothing is sent.</p>
          </div>
        </form>
      )}
    </div>
  )
}
