import { useState } from 'react'
import { Cow, GrassTuft } from '@/components/scene'
import { breedName, herdCows } from '@/data/farm'
import styles from './HerdPasture.module.css'

/** "Meet the herd": six of our cows on the pasture. Choose one to read about her. */
export function HerdPasture() {
  const [selectedId, setSelectedId] = useState(herdCows[0].id)
  const cow = herdCows.find((item) => item.id === selectedId) ?? herdCows[0]

  return (
    <div className={styles.wrap}>
      <ul className={styles.field} aria-label="Cows">
        {herdCows.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.cowButton}
              aria-pressed={item.id === selectedId}
              onClick={() => setSelectedId(item.id)}
            >
              <Cow
                className={styles.cow}
                coat={item.coat}
                pose={item.pose}
                bell={item.bell}
                flip={index % 2 === 1}
                delay={-index * 0.6}
              />
              <span className={styles.name}>{item.name}</span>
              <span className={styles.breed}>{breedName(item.coat)}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.tufts} aria-hidden="true">
        {[8, 30, 52, 74, 92].map((left) => (
          <GrassTuft key={left} className={styles.tuft} />
        ))}
      </div>

      <div className={styles.card} aria-live="polite">
        <h3 className={styles.cowName}>{cow.name}</h3>
        <p className={styles.about}>{cow.about}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Breed</dt>
            <dd>{breedName(cow.coat)}</dd>
          </div>
          <div>
            <dt>Age</dt>
            <dd>{cow.age} years</dd>
          </div>
          <div>
            <dt>Milk a day</dt>
            <dd>About {cow.litres} litres</dd>
          </div>
          <div>
            <dt>Bell</dt>
            <dd>{cow.bell ? 'Yes, a brass one' : 'Smart collar only'}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
