import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageIntro } from '@/components/ui/PageIntro'
import styles from './NotFound.module.css'

export function NotFound() {
  return (
    <>
      <title>Page not found | Hundred Bells Dairy</title>
      <PageIntro
        title="We couldn’t find that page"
        lead="The link may be old or mistyped. Go to the home page, or pick a page from the menu."
      >
        <div className={styles.actions}>
          <ButtonLink to="/" variant="pasture">
            Go to the home page
          </ButtonLink>
        </div>
      </PageIntro>
    </>
  )
}
