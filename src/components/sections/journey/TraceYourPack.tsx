import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react'
import { MilkPacket } from '@/components/scene'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { milks } from '@/data/products'
import { formatClock } from '@/data/tour'
import { sampleCodes, traceBatch, traceError, type Batch } from '@/data/trace'
import styles from './TraceYourPack.module.css'

/**
 * "Trace your pack": type the batch code from a pouch and see where and when
 * that milk was milked, chilled, tested, packed and sent out.
 */
export function TraceYourPack() {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string>()
  const [batch, setBatch] = useState<Batch>()
  const inputRef = useRef<HTMLInputElement>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)
  const samplesId = useId()

  // Take screen reader and keyboard users straight to the answer
  useEffect(() => {
    if (batch) resultRef.current?.focus()
  }, [batch])

  function trace(input: string) {
    const result = traceBatch(input)
    const message = traceError(result)
    if (result.status === 'found') {
      setCode(result.batch.code)
      setError(undefined)
      setBatch(result.batch)
    } else {
      setError(message ?? undefined)
      setBatch(undefined)
      inputRef.current?.focus()
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    trace(code)
  }

  return (
    <div className={styles.trace}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Field
          label="Batch code"
          hint={'Printed on the top seal of every pouch, for example HB\u20110412\u2011A1.'}
          error={error}
        >
          {(control) => (
            <input
              {...control}
              ref={inputRef}
              className={`${control.className} ${styles.input}`}
              name="batch"
              required
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
          )}
        </Field>
        <Button type="submit" variant="brass" className={styles.submit}>
          Trace this pack
        </Button>

        <div className={styles.samples}>
          <p id={samplesId}>No pouch to hand? Try a code from this morning:</p>
          <ul aria-labelledby={samplesId}>
            {sampleCodes.map((sample) => (
              <li key={sample}>
                <button type="button" className={styles.sample} onClick={() => trace(sample)}>
                  {sample}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </form>

      {batch ? (
        <BatchStory batch={batch} headingRef={resultRef} />
      ) : (
        <div className={styles.placeholder}>
          <MilkPacket className={styles.placeholderPacket} variant="full-cream" animated={false} />
          <p>
            Your pouch’s journey shows up here: the shed it came from, the milking time, the lab
            results and the van that brought it.
          </p>
        </div>
      )}
    </div>
  )
}

function BatchStory({
  batch,
  headingRef,
}: {
  batch: Batch
  headingRef: RefObject<HTMLHeadingElement | null>
}) {
  const milk = milks.find((item) => item.id === batch.milk)
  const steps = [
    {
      at: batch.milkedAt,
      title: `Milked in ${batch.shed}`,
      text: `From ${batch.cows} cows, at the morning milking.`,
    },
    {
      at: batch.chilledAt,
      title: `Chilled to ${batch.chilledTo} °C`,
      text: `In the bulk tank, ${batch.chilledAt - batch.milkedAt} minutes after milking.`,
    },
    {
      at: batch.testedAt,
      title: 'Passed the lab tests',
      text: `Fat ${batch.fat}, protein ${batch.protein} per 100 ml. No antibiotics found.`,
    },
    {
      at: batch.packedAt,
      title: `Packed on line ${batch.line}`,
      text: 'Pasteurised at 72 °C, cooled and sealed.',
    },
    {
      at: batch.vanLeftAt,
      title: `Left the farm in van ${batch.van}`,
      text: `On the ${batch.route} route.`,
    },
  ]

  return (
    <article className={styles.story}>
      <div className={styles.storyHead}>
        <MilkPacket className={styles.packet} variant={batch.milk} />
        <div>
          <h3 ref={headingRef} tabIndex={-1} className={styles.storyTitle}>
            {milk?.name ?? 'Milk'}, batch {batch.code}
          </h3>
          <p className={styles.storyLead}>Here is this morning’s journey for your pouch.</p>
        </div>
      </div>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <li key={step.title} className={styles.step}>
            <p className={styles.stepTime}>{formatClock(step.at)}</p>
            <div>
              <p className={styles.stepTitle}>{step.title}</p>
              <p className={styles.stepText}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.vet}>{batch.vetCheck}</p>
    </article>
  )
}
