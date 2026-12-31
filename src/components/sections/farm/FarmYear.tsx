import { useState, type CSSProperties, type ReactNode } from 'react'
import { Cow, HayBale, Pond, Tree } from '@/components/scene'
import { seasons, type Season } from '@/data/farm'
import styles from './FarmYear.module.css'

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const art: Record<Season['id'], ReactNode> = {
  summer: <Tree className={styles.art} />,
  monsoon: <Pond className={styles.art} />,
  harvest: <HayBale className={styles.art} />,
  winter: <Cow className={styles.art} coat="sahiwal" bell />,
}

/**
 * "The farm through the year": a strip of the twelve months coloured by season,
 * then what each season means for the land and for the milk. The season we are
 * in now is marked.
 */
export function FarmYear() {
  // The month when the page was opened (0 is January)
  const [month] = useState(() => new Date().getMonth())

  return (
    <div className={styles.year}>
      {/* The strip repeats the months written in each season below, so it is hidden from screen readers */}
      <div className={styles.strip} aria-hidden="true">
        {seasons.map((season) => (
          <div
            key={season.id}
            className={`${styles.band} ${styles[season.id]}`}
            style={{ '--months': season.monthNumbers.length } as CSSProperties}
          >
            <div className={styles.bar} />
            {season.monthNumbers.map((number) => (
              <span key={number} className={styles.month} data-now={number === month || undefined}>
                <span className={styles.monthShort}>{monthNames[number].slice(0, 3)}</span>
                <span className={styles.monthLetter}>{monthNames[number][0]}</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <ol className={styles.seasons}>
        {seasons.map((season) => {
          const now = season.monthNumbers.includes(month)
          return (
            <li key={season.id} className={`${styles.season} ${styles[season.id]}`}>
              <div className={styles.artBox}>{art[season.id]}</div>
              <h3 className={styles.name}>{season.name}</h3>
              <p className={styles.when}>
                {season.months}
                {now && (
                  <span className={styles.now}>
                    <span className="visually-hidden">, </span>
                    Now
                  </span>
                )}
              </p>
              <p className={styles.land}>{season.land}</p>
              <p className={styles.milk}>
                <strong>In your glass: </strong>
                {season.milk}
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
