import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import {
  BulkTank,
  FeedTrough,
  FeedTruck,
  HayBale,
  LabBench,
  MilkingStall,
  MilkPacket,
  MilkVan,
  PackingLine,
  Tree,
} from '@/components/scene'
import { journeySteps, type JourneyStepId } from '@/data/journey'
import { formatClock } from '@/data/tour'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import styles from './Journey.module.css'

function StepArt({ id }: { id: JourneyStepId }) {
  switch (id) {
    case 'feed':
      return (
        <>
          <FeedTruck className={styles.truck} />
          <HayBale className={styles.bale} />
          <FeedTrough className={styles.trough} />
        </>
      )
    case 'milking':
      return <MilkingStall className={styles.stall} coat="holstein" />
    case 'chilling':
      return <BulkTank className={styles.tank} />
    case 'testing':
      return <LabBench className={styles.lab} />
    case 'packing':
      return (
        <>
          <PackingLine className={styles.line} />
          <MilkPacket className={styles.packet} variant="full-cream" />
          <MilkPacket className={styles.packet} variant="a2" delay={-1} />
        </>
      )
    case 'vans':
      return (
        <>
          <Tree className={styles.tree} />
          <MilkVan className={styles.parkedVan} lights />
        </>
      )
  }
}

/**
 * The six steps from feed to front door. A milk van drives along a road
 * pinned to the bottom of the screen as you scroll through the steps.
 */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const smoothed = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  // With reduced motion the van keeps pace with the scroll exactly, with no easing after it
  const progress = usePrefersReducedMotion() ? scrollYProgress : smoothed
  // Slide the van from the left end of the road to the right end
  const vanLeft = useTransform(progress, (p) => `calc(${p * 100}% - ${p} * var(--van-w))`)

  return (
    <div ref={ref} className={styles.journey}>
      <ol className={styles.steps}>
        {journeySteps.map((step) => (
          <li key={step.id} className={styles.step}>
            <div className={styles.art}>
              <StepArt id={step.id} />
            </div>
            <div className={styles.copy}>
              <p className={styles.time}>{formatClock(step.minutes)}</p>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
              <ul className={styles.facts}>
                {step.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.road} aria-hidden="true">
        <div className={styles.lane}>
          <div className={styles.markers}>
            {journeySteps.map((step) => (
              <span key={step.id} className={styles.marker}>
                {formatClock(step.minutes).replace(' AM', '')}
              </span>
            ))}
          </div>
          <motion.div className={styles.van} style={{ left: vanLeft }}>
            <MilkVan moving lights />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
