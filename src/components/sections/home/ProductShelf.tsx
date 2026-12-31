import { Link } from 'react-router'
import { MilkPacket } from '@/components/scene'
import { Section } from '@/components/ui/Section'
import { formatPrice, milks } from '@/data/products'
import { Chiller } from '../chiller/Chiller'
import styles from './ProductShelf.module.css'

/** "Fresh today": the four milks on a chiller shelf, each linking to its product details. */
export function ProductShelf() {
  const shelf = {
    id: 'milk',
    items: milks.map((milk, index) => ({
      id: milk.id,
      name: milk.name,
      meta: `${milk.sizes[0].label}, ${milk.fat} fat`,
      price: formatPrice(milk.sizes[0].price),
      to: `/products#${milk.id}`,
      art: <MilkPacket variant={milk.id} volume={milk.sizes[0].label} float delay={-index * 0.8} />,
    })),
  }

  return (
    <Section
      title="Fresh today"
      lead={
        <>
          Packed at 4:45 this morning and kept at 4 °C all the way to your door. Type the code from
          any pouch into <Link to="/farm-to-door#trace">Trace your pack</Link> to see which milking
          it came from.
        </>
      }
    >
      <Chiller shelves={[shelf]} />

      <p className={styles.more}>
        We also make curd, paneer, ghee, butter and buttermilk from the same morning’s milk.{' '}
        <Link to="/products#dairy">See all dairy products</Link>
      </p>
    </Section>
  )
}
