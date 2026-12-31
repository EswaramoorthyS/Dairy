import { useId, useRef, useState, type FormEvent, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { useSearchParams } from 'react-router'
import { DairyPack, MilkPacket } from '@/components/scene'
import { Button } from '@/components/ui/Button'
import { ChoiceGroup } from '@/components/ui/ChoiceGroup'
import { ErrorSummary } from '@/components/ui/ErrorSummary'
import { Field } from '@/components/ui/Field'
import { formatPrice, milks, nameInSentence, type Milk } from '@/data/products'
import {
  addDays,
  checkPincode,
  formatDay,
  formatLitres,
  formatPhone,
  frequencies,
  fromInputDate,
  litreOptions,
  MAX_START_DAYS,
  normalisePhone,
  planErrors,
  planFromProduct,
  planPrice,
  startOfDay,
  toInputDate,
  weeklyExtras,
  WEEKS_PER_MONTH,
  type FormErrors,
  type PlanChoice,
  type PlanDetails,
} from '@/data/subscribe'
import { formatClock } from '@/data/tour'
import forms from './forms.module.css'
import styles from './PlanPicker.module.css'

type ContactDetails = Omit<PlanDetails, 'pincode'>

function litrePrice(milk: Milk) {
  return (milk.sizes.find((size) => size.label === '1 litre') ?? milk.sizes[0]).price
}

/** Field ids, in the order they appear, so the error summary lists them top to bottom. */
const fieldIds: Record<keyof PlanDetails, string> = {
  name: 'plan-name',
  phone: 'plan-phone',
  address: 'plan-address',
  pincode: 'plan-pincode',
  start: 'plan-start',
}

type PlanPickerProps = {
  /** The pincode field is shared with the pincode check further up the page. */
  pincode: string
  onPincodeChange: (value: string) => void
}

/**
 * Build a milk plan: milk, amount, how often and weekly extras, with a running
 * price beside it. Then delivery details and a demo confirmation (nothing is sent).
 */
export function PlanPicker({ pincode, onPincodeChange }: PlanPickerProps) {
  const [searchParams] = useSearchParams()
  const [{ plan: startPlan, added }] = useState(() => planFromProduct(searchParams.get('add')))
  const [choice, setChoice] = useState<PlanChoice>(startPlan)
  const [details, setDetails] = useState<ContactDetails>({
    name: '',
    phone: '',
    address: '',
    start: '',
  })
  const [errors, setErrors] = useState<FormErrors<keyof PlanDetails>>({})
  const [confirmed, setConfirmed] = useState(false)
  const [today] = useState(() => startOfDay(new Date()))
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const milkGroupId = 'plan-milk'

  const price = planPrice(choice)
  const frequency = frequencies.find((item) => item.id === choice.frequency) ?? frequencies[0]

  function choose(update: Partial<PlanChoice>) {
    setChoice((current) => ({ ...current, ...update }))
  }

  function edit(key: keyof ContactDetails, value: string) {
    setDetails((current) => ({ ...current, [key]: value }))
    clearError(key)
  }

  function clearError(key: keyof PlanDetails) {
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = planErrors({ ...details, pincode }, today)
    if (Object.keys(found).length > 0) {
      flushSync(() => setErrors(found))
      summaryRef.current?.focus()
      return
    }
    flushSync(() => setConfirmed(true))
    doneRef.current?.focus()
  }

  function changePlan() {
    flushSync(() => setConfirmed(false))
    document.getElementById(milkGroupId)?.focus()
  }

  const errorList = (Object.keys(fieldIds) as Array<keyof PlanDetails>)
    .filter((key) => errors[key])
    .map((key) => ({ id: fieldIds[key], message: errors[key] as string }))

  return (
    <div className={styles.planner}>
      {confirmed ? (
        <Confirmation
          headingRef={doneRef}
          choice={choice}
          details={{ ...details, pincode }}
          frequencyPhrase={frequency.phrase}
          perMonth={price.perMonth}
          onChange={changePlan}
        />
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <ErrorSummary
            ref={summaryRef}
            title={
              errorList.length === 1
                ? 'Fix 1 thing to start your deliveries'
                : `Fix ${errorList.length} things to start your deliveries`
            }
            errors={errorList}
          />

          {added && (
            <p className={styles.added}>We’ve added {nameInSentence(added.name)} to your plan.</p>
          )}

          <ChoiceGroup
            id={milkGroupId}
            className={styles.step}
            legend="Choose your milk"
            name="milk"
            look="cards"
            value={choice.milkId}
            onChange={(id) => {
              const milk = milks.find((item) => item.id === id)
              if (milk) choose({ milkId: milk.id })
            }}
            options={milks.map((milk) => ({
              value: milk.id,
              label: milk.name,
              description: `${milk.fat} fat, ${formatPrice(litrePrice(milk))} a litre`,
              art: <MilkPacket variant={milk.id} volume="1 litre" animated={false} />,
            }))}
          />

          <ChoiceGroup
            className={styles.step}
            legend="How much at each delivery"
            hint="Most families of four take 1 to 1.5 litres a day."
            name="litres"
            value={String(choice.litres)}
            onChange={(value) => choose({ litres: Number(value) })}
            options={litreOptions.map((litres) => ({
              value: String(litres),
              label: formatLitres(litres),
            }))}
          />

          <ChoiceGroup
            className={styles.step}
            legend="How often"
            name="frequency"
            value={choice.frequency}
            onChange={(id) => {
              const next = frequencies.find((item) => item.id === id)
              if (next) choose({ frequency: next.id })
            }}
            options={frequencies.map((item) => ({ value: item.id, label: item.label }))}
          />

          <ChoiceGroup
            className={styles.step}
            legend="Add weekly extras"
            hint="They come once a week, with your first delivery of the week. Skip this if you only want milk."
            name="extras"
            look="cards"
            multiple
            value={choice.extras}
            onChange={(extras) => choose({ extras })}
            options={weeklyExtras.map((extra) => ({
              value: extra.id,
              label: extra.name,
              description: `${extra.size}, ${formatPrice(extra.price)} a week`,
              art: <DairyPack kind={extra.id} animated={false} />,
            }))}
          />

          <fieldset className={styles.step}>
            <legend>Where and when</legend>
            <div className={styles.details}>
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
              <Field
                id={fieldIds.address}
                label="Address"
                hint="House or flat number, street and a landmark, so the driver finds you in the dark."
                error={errors.address}
              >
                {(control) => (
                  <textarea
                    {...control}
                    className={`${control.className} ${styles.address}`}
                    name="address"
                    required
                    autoComplete="street-address"
                    rows={3}
                    value={details.address}
                    onChange={(event) => edit('address', event.target.value)}
                  />
                )}
              </Field>
              <div className={forms.pair}>
                <Field
                  id={fieldIds.pincode}
                  label="Pincode"
                  hint="Six numbers."
                  error={errors.pincode}
                >
                  {(control) => (
                    <input
                      {...control}
                      name="pincode"
                      required
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={8}
                      value={pincode}
                      onChange={(event) => {
                        onPincodeChange(event.target.value)
                        clearError('pincode')
                      }}
                    />
                  )}
                </Field>
                <Field
                  id={fieldIds.start}
                  label="First delivery"
                  hint="Any day from tomorrow."
                  error={errors.start}
                >
                  {(control) => (
                    <input
                      {...control}
                      name="start"
                      required
                      type="date"
                      min={toInputDate(addDays(today, 1))}
                      max={toInputDate(addDays(today, MAX_START_DAYS))}
                      value={details.start}
                      onChange={(event) => edit('start', event.target.value)}
                    />
                  )}
                </Field>
              </div>
            </div>
          </fieldset>

          <div className={styles.submitArea}>
            <div className={forms.actions}>
              <Button type="submit" variant="brass">
                Start my deliveries
              </Button>
              <p className={styles.inlineTotal}>About {formatPrice(price.perMonth)} a month</p>
            </div>
            <p className={forms.demo}>
              This is a demo site: the form checks your details, but nothing is sent.
            </p>
          </div>
        </form>
      )}

      <PlanSummary choice={choice} frequencyPhrase={frequency.phrase} />
    </div>
  )
}

function PlanSummary({ choice, frequencyPhrase }: { choice: PlanChoice; frequencyPhrase: string }) {
  const titleId = useId()
  const price = planPrice(choice)
  const deliveries = frequencies.find((item) => item.id === choice.frequency)?.perMonth ?? 30
  const extras = weeklyExtras.filter((extra) => choice.extras.includes(extra.id))

  return (
    <aside className={styles.summary} aria-labelledby={titleId}>
      <div className={styles.summaryHead}>
        <MilkPacket
          className={styles.summaryPacket}
          variant={price.milk.id}
          volume={price.pouches[0]?.label}
          float
        />
        <div>
          <h3 id={titleId} className={styles.summaryTitle}>
            Your plan
          </h3>
          <p className={styles.summaryLine}>
            {formatLitres(choice.litres)} of {nameInSentence(price.milk.name)}, {frequencyPhrase}
          </p>
        </div>
      </div>

      <ul className={styles.pouches}>
        {price.pouches.map((pouch) => (
          <li key={pouch.label}>
            {pouch.count} × {pouch.label} {pouch.count === 1 ? 'pouch' : 'pouches'}
          </li>
        ))}
      </ul>
      {extras.length > 0 && (
        <p className={styles.weekly}>
          Once a week: {extras.map((extra) => `${extra.name} ${extra.size}`).join(', ')}
        </p>
      )}

      <dl className={styles.prices}>
        <div>
          <dt>Each delivery</dt>
          <dd>{formatPrice(price.perDelivery)}</dd>
        </div>
        <div>
          <dt>Weekly extras</dt>
          <dd>{price.extrasPerWeek > 0 ? formatPrice(price.extrasPerWeek) : 'None'}</dd>
        </div>
        <div className={styles.total}>
          <dt>About a month</dt>
          <dd aria-live="polite">{formatPrice(price.perMonth)}</dd>
        </div>
      </dl>

      <p className={styles.small}>
        Worked out on {deliveries} deliveries and {WEEKS_PER_MONTH} weeks a month. You pay at the
        end of each month, and you can pause any day before 9 PM.
      </p>
    </aside>
  )
}

type ConfirmationProps = {
  headingRef: RefObject<HTMLHeadingElement | null>
  choice: PlanChoice
  details: PlanDetails
  frequencyPhrase: string
  perMonth: number
  onChange: () => void
}

function Confirmation({
  headingRef,
  choice,
  details,
  frequencyPhrase,
  perMonth,
  onChange,
}: ConfirmationProps) {
  const start = fromInputDate(details.start)
  const pincode = checkPincode(details.pincode)
  const area = pincode.status === 'covered' ? pincode.area : undefined
  const milk = milks.find((item) => item.id === choice.milkId) ?? milks[0]
  const phone = normalisePhone(details.phone)

  return (
    <div className={`${forms.done} ${styles.done}`}>
      <h3 ref={headingRef} tabIndex={-1} className={forms.doneTitle}>
        {start ? `Your first delivery: ${formatDay(start)}` : 'Your plan is ready'}
      </h3>
      <p>
        {formatLitres(choice.litres)} of {nameInSentence(milk.name)}, {frequencyPhrase}
        {area && (
          <>
            , on the {area.route} route. Van <span className={forms.nowrap}>{area.van}</span>{' '}
            usually reaches you by {formatClock(area.arrivesBy)}
          </>
        )}
        . About {formatPrice(perMonth)} a month.
      </p>
      <p className={forms.doneNote}>
        This is a demo site, so nothing was sent and no van is coming.
        {phone && ` On the real site, we would call ${formatPhone(phone)} to confirm.`}
      </p>
      <Button onClick={onChange}>Change my plan</Button>
    </div>
  )
}
