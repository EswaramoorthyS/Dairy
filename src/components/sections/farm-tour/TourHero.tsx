import { Fragment } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { site } from '@/data/site'
import styles from './FarmTour.module.css'

/**
 * The tagline split into its sentences, one per line. The last two words of each
 * sentence stay together, so a number like "4." or "7." never starts a line on its own.
 */
const headlineLines = site.tagline.split(/(?<=\.)\s+/).map((sentence) => {
  const lastTwo = sentence.match(/\S+\s\S+$/)?.[0] ?? sentence
  return { start: sentence.slice(0, sentence.length - lastTwo.length), end: lastTwo }
})

/** The page's h1, lead and main actions. Shared by both versions of the tour. */
export function TourHero({ titleId, showHint }: { titleId: string; showHint: boolean }) {
  return (
    <>
      <h1 id={titleId} className={styles.title}>
        {headlineLines.map((line, index) => (
          <Fragment key={line.end}>
            {/* Keeps a space between the sentences for screen readers and copy-paste */}
            {index > 0 && ' '}
            <span className={styles.titleLine}>
              {line.start}
              <span className={styles.keepTogether}>{line.end}</span>
            </span>
          </Fragment>
        ))}
      </h1>
      <p className={styles.lead}>{site.summary}</p>
      <div className={styles.actions}>
        <ButtonLink to="/subscribe">Subscribe to daily milk</ButtonLink>
        <ButtonLink to="/farm" variant="outline">
          See the farm
        </ButtonLink>
      </div>
      {showHint && (
        <p className={styles.hint}>
          <span className={styles.hintArrow} aria-hidden="true">
            ↓
          </span>
          Scroll to follow the morning
        </p>
      )}
    </>
  )
}
