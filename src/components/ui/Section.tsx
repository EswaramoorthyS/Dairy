import { useId, type ReactNode } from 'react'
import { Container } from './Container'
import styles from './Section.module.css'

type SectionProps = {
  title: string
  lead?: ReactNode
  /** Background: milk (default), white, sky, meadow, night or pasture. */
  tone?: 'milk' | 'white' | 'sky' | 'meadow' | 'night' | 'pasture'
  id?: string
  className?: string
  children: ReactNode
}

/** A page section with an h2 heading and optional lead, named by its heading for screen readers. */
export function Section({ title, lead, tone = 'milk', id, className, children }: SectionProps) {
  const headingId = useId()
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={[styles.section, styles[tone], className].filter(Boolean).join(' ')}
    >
      <Container>
        <div className={styles.head}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
        {children}
      </Container>
    </section>
  )
}
