import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { formatClock, minutesAt, tourStages } from '@/data/tour'
import { FarHills, Skyline } from './FarLand'
import { StageScene } from './StageScene'
import { TourHero } from './TourHero'
import styles from './FarmTour.module.css'

const STAGES = tourStages.length
const stageIndexes = tourStages.map((_, index) => index)

/** Fixed star positions (a small seeded generator, so they don't jump between renders). */
const stars = Array.from({ length: 42 }, (_, index) => {
  const random = (seed: number) => {
    const value = Math.sin(seed * 9301 + 49297) * 233280
    return value - Math.floor(value)
  }
  return {
    left: random(index + 1) * 100,
    top: random(index + 101) * 100,
    size: 1 + random(index + 201) * 2,
    delay: random(index + 301) * 3,
  }
})

/**
 * The scroll tour: the section is several screens tall, and while you scroll through it
 * one screen stays pinned and the farm pans sideways, from 4:00 AM to 7:00 AM.
 */
export function TourPinned() {
  const titleId = useId()
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)

  // Layout, measured from the pinned screen. Stages are at least 1.4x as wide as they
  // are tall, so on a phone each scene is wider than the screen and pans into view.
  const viewWidth = useMotionValue(1)
  const stageWidth = useMotionValue(1)
  const maxShift = useMotionValue(0)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const measure = () => {
      const width = Math.max(viewport.clientWidth, 1)
      const stage = Math.max(width, Math.round(viewport.clientHeight * 1.4))
      const shift = Math.max(stage * STAGES - width, 0)
      viewWidth.set(width)
      stageWidth.set(stage)
      maxShift.set(shift)
      viewport.style.setProperty('--stage-w', `${stage}px`)
      viewport.style.setProperty('--far-shift', `${Math.round(shift * 0.35)}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [viewWidth, stageWidth, maxShift])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 170, damping: 32, restDelta: 0.0001 })

  const trackX = useTransform(() => -progress.get() * maxShift.get())
  const farX = useTransform(() => -progress.get() * maxShift.get() * 0.35)
  // 0 when the first stage is centred on screen, 1 for the second, ...
  const position = useTransform(
    () => (progress.get() * maxShift.get() + viewWidth.get() / 2) / stageWidth.get() - 0.5,
  )

  const skyTop = useTransform(
    position,
    stageIndexes,
    tourStages.map((stage) => stage.skyTop),
  )
  const skyBottom = useTransform(
    position,
    stageIndexes,
    tourStages.map((stage) => stage.skyBottom),
  )
  const skyBackground = useTransform(
    () => `linear-gradient(180deg, ${skyTop.get()} 0%, ${skyBottom.get()} 78%)`,
  )
  const nightOpacity = useTransform(
    position,
    stageIndexes,
    tourStages.map((stage) => stage.night),
  )
  const starsOpacity = useTransform(position, [0, 1.8], [1, 0])
  const sunTop = useTransform(position, [1.4, 3.2, 5], ['78%', '30%', '8%'])
  const sunOpacity = useTransform(position, [1.3, 2.2], [0, 1])
  const heroOpacity = useTransform(progress, [0, 0.035], [1, 0])
  const captionOpacity = useTransform(progress, [0.025, 0.06], [0, 1])

  const [activeStage, setActiveStage] = useState(0)
  const [minutes, setMinutes] = useState(tourStages[0].minutes)
  const [heroHidden, setHeroHidden] = useState(false)

  useMotionValueEvent(position, 'change', (value) => {
    setActiveStage(Math.round(Math.min(Math.max(value, 0), STAGES - 1)))
    setMinutes(minutesAt(value))
  })
  useMotionValueEvent(progress, 'change', (value) => setHeroHidden(value > 0.03))

  /** Scroll the page so the chosen stage is centred on screen. */
  const goToStage = (index: number) => {
    const section = sectionRef.current
    if (!section) return
    const centre = (index + 0.5) * stageWidth.get() - viewWidth.get() / 2
    const target = maxShift.get() > 0 ? Math.min(Math.max(centre / maxShift.get(), 0), 1) : 0
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    const range = section.offsetHeight - window.innerHeight
    window.scrollTo({ top: sectionTop + target * range, behavior: 'smooth' })
  }

  const stage = tourStages[activeStage]

  return (
    <section
      ref={sectionRef}
      className={styles.tour}
      style={{ '--stages': STAGES } as CSSProperties}
      aria-labelledby={titleId}
    >
      <div ref={viewportRef} className={styles.viewport}>
        <motion.div className={styles.sky} style={{ background: skyBackground }} />
        <motion.div className={styles.stars} style={{ opacity: starsOpacity }} aria-hidden="true">
          {stars.map((star) => (
            <span
              key={`${star.left}-${star.top}`}
              className={styles.star}
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                animationDelay: `${-star.delay}s`,
              }}
            />
          ))}
          <span className={styles.moon} />
        </motion.div>
        <motion.div
          className={styles.sun}
          style={{ top: sunTop, opacity: sunOpacity }}
          aria-hidden="true"
        />

        <motion.div className={styles.far} style={{ x: farX }} aria-hidden="true">
          <FarHills />
          <Skyline className={styles.skyline} />
        </motion.div>

        <motion.div className={styles.track} style={{ x: trackX }}>
          <div className={styles.ground} />
          <div className={styles.road} />
          {tourStages.map((item) => (
            <div key={item.id} className={styles.stage}>
              <StageScene id={item.id} position={position} stageWidth={stageWidth} />
            </div>
          ))}
        </motion.div>

        <motion.div className={styles.night} style={{ opacity: nightOpacity }} />

        <motion.div className={styles.hero} style={{ opacity: heroOpacity }} inert={heroHidden}>
          <TourHero titleId={titleId} showHint />
        </motion.div>

        {/* Clock, stage caption and timeline. Inert until the hero has faded out. */}
        <motion.div
          className={styles.caption}
          style={{ opacity: captionOpacity }}
          inert={!heroHidden}
        >
          <p className={styles.clock}>{formatClock(minutes)}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <p className={styles.stageTitle}>{stage.title}</p>
              <p className={styles.stageText}>{stage.text}</p>
            </motion.div>
          </AnimatePresence>

          <nav className={styles.rail} aria-label="Morning timeline">
            <ol className={styles.railList}>
              {tourStages.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={styles.railButton}
                    aria-current={index === activeStage ? 'step' : undefined}
                    aria-label={`${formatClock(item.minutes)}: ${item.title}`}
                    onClick={() => goToStage(index)}
                  >
                    {formatClock(item.minutes).replace(' AM', '')}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </motion.div>
      </div>
    </section>
  )
}
