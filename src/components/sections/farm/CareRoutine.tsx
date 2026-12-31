import { careDay } from '@/data/farm'
import { formatClock } from '@/data/tour'
import styles from './CareRoutine.module.css'

/** "A day for the herd": the daily care routine, in order, from 4:00 AM to lights down. */
export function CareRoutine() {
  return (
    <ol className={styles.day}>
      {careDay.map((step) => (
        <li key={step.minutes} className={styles.step}>
          <p className={styles.time}>{formatClock(step.minutes)}</p>
          <div>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
