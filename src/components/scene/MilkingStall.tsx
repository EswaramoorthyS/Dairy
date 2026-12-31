import { Cow, type CowCoat } from './Cow'
import { MilkingMachine } from './MilkingMachine'
import styles from './MilkingStall.module.css'

type MilkingStallProps = {
  coat?: CowCoat
  delay?: number
  /** Size it with a width or a height: the stall keeps its own shape. */
  className?: string
}

/**
 * A cow being milked: the machine stands under her belly, sized and placed so its
 * teat cups reach the udder. Two drawings, so it's a <div>, not one SVG.
 */
export function MilkingStall({ coat = 'holstein', delay = 0, className }: MilkingStallProps) {
  return (
    <div className={[styles.stall, className].filter(Boolean).join(' ')}>
      <Cow coat={coat} bell delay={delay} className={styles.cow} />
      <MilkingMachine delay={delay} className={styles.machine} />
    </div>
  )
}
