import type { ReactNode } from 'react'
import { Container } from './Container'
import styles from './PageIntro.module.css'

type PageIntroProps = {
  title: string
  lead: string
  /** Decorative drawing shown beside the text on wide screens and below it on phones. */
  art?: ReactNode
  children?: ReactNode
}

/** The opening block of an inner page: the page's h1, a short lead paragraph and an optional drawing. */
export function PageIntro({ title, lead, art, children }: PageIntroProps) {
  return (
    <section className={[styles.intro, art ? styles.withArt : ''].join(' ')}>
      <Container className={styles.inner}>
        <div className={styles.text}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          {children}
        </div>
        {art && <div className={styles.art}>{art}</div>}
      </Container>
    </section>
  )
}
