import { useState } from 'react'
import { landCare, landUse, type LandUseId } from '@/data/farm'
import styles from './LandUse.module.css'

const COLUMNS = 8
const TILE = 40
const GAP = 6

/** One acre square: the use's colour plus a small drawing, so it never relies on colour alone. */
function Acre({ id }: { id: LandUseId }) {
  return (
    <>
      <rect width={TILE} height={TILE} rx="6" className={styles[id]} />
      <g
        fill="none"
        stroke="rgb(255 255 255 / 0.8)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {id === 'fodder' && <path d="M5 17 L17 5 M5 29 L29 5 M11 35 L35 11 M23 35 L35 23" />}
        {id === 'pasture' && (
          <path d="M9 19 L7 13 M12 19 V11 M15 19 L17 13 M25 17 L23 11 M28 17 V9 M31 17 L33 11 M16 32 L14 26 M19 32 V24 M22 32 L24 26" />
        )}
        {id === 'buildings' && <path d="M10 31 V19 L20 11 L30 19 V31 Z M17 31 V24 H23 V31" />}
        {id === 'solar' && <path d="M9 11 H31 V29 H9 Z M9 20 H31 M16.3 11 V29 M23.6 11 V29" />}
        {id === 'trees' && (
          <>
            <circle cx="20" cy="17" r="8" />
            <path d="M20 25 V33" />
          </>
        )}
        {id === 'ponds' && (
          <path d="M8 16 Q12 12 16 16 T24 16 T32 16 M8 25 Q12 21 16 25 T24 25 T32 25" />
        )}
      </g>
    </>
  )
}

/**
 * "How we use the 40 acres": a field plan with one square per acre, a legend with
 * the numbers, and how the land is looked after. Pointing at a square or a legend
 * row picks out that use in both.
 */
export function LandUse() {
  const [active, setActive] = useState<LandUseId | null>(null)
  const tiles = landUse.flatMap((use) => Array.from({ length: use.acres }, () => use.id))
  const rows = Math.ceil(tiles.length / COLUMNS)
  const width = COLUMNS * TILE + (COLUMNS - 1) * GAP
  const height = rows * TILE + (rows - 1) * GAP
  const dimmed = (id: LandUseId) => (active !== null && active !== id ? true : undefined)

  return (
    <div className={styles.land}>
      <div className={styles.split}>
        <figure className={styles.plan}>
          <svg
            className={styles.grid}
            viewBox={`0 0 ${width} ${height}`}
            aria-hidden="true"
            focusable="false"
            onPointerLeave={() => setActive(null)}
          >
            {tiles.map((id, index) => (
              <g
                key={index}
                className={styles.tile}
                transform={`translate(${(index % COLUMNS) * (TILE + GAP)} ${Math.floor(index / COLUMNS) * (TILE + GAP)})`}
                data-dimmed={dimmed(id)}
                onPointerEnter={() => setActive(id)}
              >
                <Acre id={id} />
              </g>
            ))}
          </svg>
          <figcaption className={styles.caption}>Each square is one acre.</figcaption>
        </figure>

        <ul className={styles.legend} aria-label="Land use" onPointerLeave={() => setActive(null)}>
          {landUse.map((use) => (
            <li
              key={use.id}
              className={styles.use}
              data-dimmed={dimmed(use.id)}
              onPointerEnter={() => setActive(use.id)}
            >
              <svg
                className={styles.swatch}
                viewBox="0 0 40 40"
                aria-hidden="true"
                focusable="false"
              >
                <Acre id={use.id} />
              </svg>
              <p className={styles.name}>{use.name}</p>
              <p className={styles.acres}>
                {use.acres} {use.acres === 1 ? 'acre' : 'acres'}
              </p>
              <p className={styles.text}>{use.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <ul className={styles.care}>
        {landCare.map((item) => (
          <li key={item.title} className={styles.careItem}>
            <h3 className={styles.careTitle}>{item.title}</h3>
            <p className={styles.careText}>{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
