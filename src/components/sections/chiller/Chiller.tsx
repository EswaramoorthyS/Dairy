import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './Chiller.module.css'

export type ChillerItem = {
  id: string
  name: string
  /** Size and one key fact, shown on the price tag. */
  meta: string
  price: string
  /** The product drawing. */
  art: ReactNode
  to: string
}

export type ChillerShelf = {
  id: string
  /** Sign above the shelf. Leave out for a single unlabelled shelf. */
  label?: string
  items: ChillerItem[]
}

/**
 * A steel-framed shop chiller. Each product stands on the shelf with a brass
 * price tag below it, and the whole item links to the product's details.
 */
export function Chiller({ shelves }: { shelves: ChillerShelf[] }) {
  return (
    <div className={styles.chiller}>
      {shelves.map((shelf) => (
        <ChillerShelfRow key={shelf.id} shelf={shelf} />
      ))}
    </div>
  )
}

function ChillerShelfRow({ shelf }: { shelf: ChillerShelf }) {
  const labelId = useId()
  return (
    <div className={styles.shelf}>
      {shelf.label && (
        <p id={labelId} className={styles.sign}>
          {shelf.label}
        </p>
      )}
      <ul className={styles.items} aria-labelledby={shelf.label ? labelId : undefined}>
        {shelf.items.map((item) => (
          <li key={item.id}>
            <Link to={item.to} className={styles.item}>
              <span className={styles.art}>{item.art}</span>
              <span className={styles.lip} aria-hidden="true" />
              <span className={styles.tag}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.meta}>{item.meta}</span>
                <span className={styles.price}>{item.price}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
