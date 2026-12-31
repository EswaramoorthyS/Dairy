import { useId, useState } from 'react'
import { BellMark } from '@/components/brand/BellMark'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { useBellChime } from '@/hooks/useBellChime'
import styles from './SubscribeBand.module.css'

/** Closing call to action, with a cowbell visitors can ring. */
export function SubscribeBand() {
  const headingId = useId()
  const chime = useBellChime()
  const [rings, setRings] = useState(0)

  function ring() {
    chime()
    setRings((count) => count + 1)
  }

  return (
    <section className={styles.band} aria-labelledby={headingId}>
      <Container className={styles.inner}>
        <button type="button" className={styles.bellButton} onClick={ring}>
          <span className={styles.bellDisc}>
            {/* A new key restarts the swing on every ring */}
            <BellMark
              key={rings}
              className={[styles.bell, rings > 0 && styles.swing].filter(Boolean).join(' ')}
              strapColor="var(--c-sky)"
            />
          </span>
          <span className={styles.bellLabel}>Ring the bell</span>
        </button>

        <div className={styles.copy}>
          <h2 id={headingId} className={styles.title}>
            Start your milk from tomorrow morning
          </h2>
          <p className={styles.text}>
            Pick your milk and how much you need. Pause, skip or change it any day before 9 PM.
          </p>
          <ButtonLink to="/subscribe" variant="pasture" className={styles.cta}>
            Choose your milk
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
