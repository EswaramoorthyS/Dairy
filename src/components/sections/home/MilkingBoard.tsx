import { useId } from 'react'
import { Container } from '@/components/ui/Container'
import { Count } from '@/components/ui/Count'
import { herd, readings, vanProgress, vanRuns, vanStatus } from '@/data/board'
import { formatClock } from '@/data/tour'
import styles from './MilkingBoard.module.css'

/** "This morning on the farm": today's milking readings and the vans out on delivery. */
export function MilkingBoard() {
  const headingId = useId()

  return (
    <section className={styles.board} aria-labelledby={headingId}>
      <Container>
        <div className={styles.head}>
          <h2 id={headingId} className={styles.title}>
            This morning on the farm
          </h2>
          <p className={styles.lead}>
            Today’s numbers, from the first bell at 4:00 to the last van out at 6:10.
          </p>
        </div>

        <div className={styles.layout}>
          <dl className={styles.readings}>
            {readings.map((reading) => (
              <div key={reading.id} className={styles.reading}>
                <dt className={styles.label}>{reading.label}</dt>
                <dd className={styles.value}>
                  <Count value={reading.value} decimals={reading.decimals} />
                  <span className={styles.unit}> {reading.unit}</span>
                </dd>
                <dd className={styles.note}>
                  {reading.id === 'cows' && <HerdDots />}
                  {reading.note}
                </dd>
              </div>
            ))}
          </dl>

          <VanDepartures />
        </div>
      </Container>
    </section>
  )
}

/** One dot per cow: filled if milked this morning, hollow if resting. */
function HerdDots() {
  const columns = 20
  const gap = 9
  return (
    <svg
      className={styles.herd}
      viewBox={`0 0 ${columns * gap} ${(herd.total / columns) * gap}`}
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: herd.total }, (_, index) => {
        const milked = index < herd.milked
        return (
          <circle
            key={index}
            cx={(index % columns) * gap + gap / 2}
            cy={Math.floor(index / columns) * gap + gap / 2}
            r={milked ? 3 : 2.4}
            fill={milked ? 'var(--c-brass)' : 'none'}
            stroke={milked ? 'none' : 'var(--c-sky)'}
            strokeWidth="1.2"
          />
        )
      })}
    </svg>
  )
}

function VanDepartures() {
  return (
    <div className={styles.departures}>
      <table className={styles.table}>
        <caption className={styles.caption}>Vans out this morning</caption>
        <thead>
          <tr>
            <th scope="col">Van</th>
            <th scope="col">Left</th>
            <th scope="col">Homes reached</th>
          </tr>
        </thead>
        <tbody>
          {vanRuns.map((run) => {
            const status = vanStatus(run)
            return (
              <tr key={run.id}>
                <th scope="row">
                  <span className={styles.vanId}>{run.id}</span>
                  <span className={styles.route}>{run.route}</span>
                </th>
                <td className={styles.time}>{formatClock(run.departed)}</td>
                <td>
                  <span className={styles.progress}>
                    <span className={styles.bar} aria-hidden="true">
                      <span
                        className={styles.fill}
                        style={{ width: `${vanProgress(run) * 100}%` }}
                      />
                    </span>
                    <span className={styles.homes}>
                      {run.reached} of {run.homes}
                    </span>
                  </span>
                  <span
                    className={styles.status}
                    data-status={status === 'Delivered' ? 'delivered' : 'moving'}
                  >
                    {status}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
