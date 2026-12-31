import { MilkingStall } from '@/components/scene'
import { sensorMilking } from '@/data/smart'
import styles from './SensorMilking.module.css'

/** "Milking that knows each cow": what the sensors in the milking stalls do. */
export function SensorMilking() {
  return (
    <div className={styles.layout}>
      <div className={styles.art}>
        <MilkingStall className={styles.stall} coat="jersey" />
      </div>
      <ul className={styles.points}>
        {sensorMilking.map((point) => (
          <li key={point.title}>
            <h3 className={styles.title}>{point.title}</h3>
            <p className={styles.text}>{point.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
