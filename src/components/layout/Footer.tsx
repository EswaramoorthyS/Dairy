import { Link } from 'react-router'
import { BellMark } from '@/components/brand/BellMark'
import { Container } from '@/components/ui/Container'
import { navItems, site, subscribeItem } from '@/data/site'
import { useAnimationsPaused } from '@/hooks/useAnimationsPaused'
import styles from './Footer.module.css'

export function Footer() {
  const { contact, facts } = site
  const year = new Date().getFullYear()
  const [animationsPaused, setAnimationsPaused] = useAnimationsPaused()

  return (
    <footer className={styles.footer}>
      <svg
        className={styles.hills}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 80 V46 C160 18 300 10 470 30 C640 50 760 64 930 44 C1100 24 1260 6 1440 28 V80 Z"
          fill="var(--c-pasture)"
        />
      </svg>

      <div className={styles.body}>
        <Container className={styles.grid}>
          <div className={styles.brandColumn}>
            <Link to="/" className={styles.brand}>
              <BellMark className={styles.mark} strapColor="var(--c-milk)" />
              <span>{site.name}</span>
            </Link>
            <p className={styles.tagline}>{site.tagline}</p>
            <p className={styles.summary}>{site.summary}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className={styles.heading}>Explore</h2>
            <ul className={styles.links}>
              {[...navItems, subscribeItem].map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Visit the farm</h2>
            <address className={styles.address}>
              {contact.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <p className={styles.small}>{contact.shopHours}</p>
            <p className={styles.small}>{contact.visitHours}</p>
          </div>

          <div>
            <h2 className={styles.heading}>Talk to us</h2>
            <ul className={styles.links}>
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
            <p className={styles.small}>Milk delivered {facts.deliveryWindow}</p>
          </div>
        </Container>

        <Container>
          <div className={styles.bottom}>
            <p>
              © {year} {site.name}
            </p>
            <p>Farm details on this site are sample content.</p>
            {/* The label names what the button does next: pause, or play again */}
            <button
              type="button"
              className={styles.pause}
              data-paused={animationsPaused}
              onClick={() => setAnimationsPaused(!animationsPaused)}
            >
              <span className={styles.pauseIcon} aria-hidden="true" />
              {animationsPaused ? 'Play animations' : 'Pause animations'}
            </button>
          </div>
        </Container>
      </div>
    </footer>
  )
}
