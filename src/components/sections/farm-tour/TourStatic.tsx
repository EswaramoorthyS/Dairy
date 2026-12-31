import { useMotionValue } from 'motion/react'
import { useId, type CSSProperties } from 'react'
import { Container } from '@/components/ui/Container'
import { formatClock, tourStages, type TourStage } from '@/data/tour'
import { FarHills, Skyline } from './FarLand'
import { StageScene } from './StageScene'
import { TourHero } from './TourHero'
import styles from './FarmTour.module.css'

function StaticStage({ stage, index }: { stage: TourStage; index: number }) {
  // Fixed values: the scene is drawn in its resting pose, nothing moves with scroll
  const position = useMotionValue(index)
  const stageWidth = useMotionValue(0)
  const style = {
    background: `linear-gradient(180deg, ${stage.skyTop} 0%, ${stage.skyBottom} 78%)`,
  } as CSSProperties
  const onRoad = stage.id === 'vans' || stage.id === 'city' || stage.id === 'door'

  return (
    <div className={styles.frame} style={style}>
      <div className={styles.frameFar} aria-hidden="true">
        <FarHills />
        {onRoad && <Skyline className={styles.skyline} />}
      </div>
      <div className={styles.ground} />
      {onRoad && <div className={styles.frameRoad} />}
      <div className={styles.frameScene}>
        <StageScene id={stage.id} position={position} stageWidth={stageWidth} />
      </div>
      <div className={styles.night} style={{ opacity: stage.night }} />
    </div>
  )
}

/**
 * The tour for visitors who have asked their OS to reduce motion:
 * the same seven scenes, stacked down the page, with no pinning or panning.
 */
export function TourStatic() {
  const titleId = useId()
  return (
    <section className={styles.static} aria-labelledby={titleId}>
      <Container>
        <div className={styles.staticHero}>
          <TourHero titleId={titleId} showHint={false} />
        </div>
        <ol className={styles.staticList}>
          {tourStages.map((stage, index) => (
            <li key={stage.id} className={styles.staticItem}>
              <StaticStage stage={stage} index={index} />
              <div>
                <p className={styles.clock}>{formatClock(stage.minutes)}</p>
                <h2 className={styles.stageTitle}>{stage.title}</h2>
                <p className={styles.stageText}>{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
