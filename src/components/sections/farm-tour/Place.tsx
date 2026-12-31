import { motion, type MotionValue } from 'motion/react'
import type { ReactNode } from 'react'
import styles from './FarmTour.module.css'

type PlaceProps = {
  /** Distance from the stage's left edge, in % of the stage width */
  left: number
  /** Distance from the stage's bottom edge, in % of the stage height */
  bottom: number
  /** Height of the drawing, in % of the stage height. Width follows the drawing's shape. */
  height: number
  /** Stacking order: 1 back row, 2 middle, 3 front row */
  z?: number
  /** Extra sideways movement driven by scroll, in px */
  x?: MotionValue<number>
  children: ReactNode
}

/** Positions one drawing inside a tour stage. */
export function Place({ left, bottom, height, z = 1, x, children }: PlaceProps) {
  return (
    <motion.div
      className={styles.place}
      style={{ left: `${left}%`, bottom: `${bottom}%`, height: `${height}%`, zIndex: z, x }}
    >
      {children}
    </motion.div>
  )
}
