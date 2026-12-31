import { useState } from 'react'
import { formatDuration, monitoredCows, totalMinutes } from '@/data/smart'
import { formatClock } from '@/data/tour'
import { ChewingChart } from './ChewingChart'
import styles from './CowMonitor.module.css'

/** "What the collars saw last night": one cow's readings, her chewing chart and any alerts. */
export function CowMonitor() {
  const [cowId, setCowId] = useState(monitoredCows[0].id)
  const cow = monitoredCows.find((item) => item.id === cowId) ?? monitoredCows[0]

  return (
    <div className={styles.monitor}>
      <div className={styles.pick} role="group" aria-label="Choose a cow">
        {monitoredCows.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.cowButton}
            aria-pressed={item.id === cowId}
            onClick={() => setCowId(item.id)}
          >
            <span className={styles.cowName}>{item.name}</span>
            <span className={styles.cowTag}>{item.tag}</span>
            {item.alert && (
              <span className={styles.flag}>
                <span className={styles.flagIcon} aria-hidden="true">
                  !
                </span>
                Alert
              </span>
            )}
          </button>
        ))}
      </div>

      <div className={styles.layout}>
        <div className={styles.chart}>
          {/* Key by cow so hover state resets when switching */}
          <ChewingChart key={cow.id} cow={cow} />
        </div>

        <div className={styles.side}>
          <dl className={styles.readings}>
            <div>
              <dt>Chewing, last 24 hours</dt>
              <dd>{formatDuration(totalMinutes(cow.chewing))}</dd>
            </div>
            <div>
              <dt>Steps</dt>
              <dd>{cow.steps.toLocaleString('en-IN')}</dd>
            </div>
            <div>
              <dt>Lying down</dt>
              <dd>{cow.lyingHours} h</dd>
            </div>
            <div>
              <dt>Temperature</dt>
              <dd>{cow.temperature} °C</dd>
            </div>
          </dl>

          {cow.alert ? (
            <div className={styles.alert}>
              <h3 className={styles.alertTitle}>What happened overnight</h3>
              <ol className={styles.messages}>
                {cow.alert.map((message) => (
                  <li key={message.at} className={styles.message}>
                    <p className={styles.messageMeta}>
                      <span>{message.from}</span>
                      <span>{formatClock(message.at)}</span>
                    </p>
                    <p>{message.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <p className={styles.calm}>
              No alerts for {cow.name}. Her chewing, steps and temperature are all in her normal
              range.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
