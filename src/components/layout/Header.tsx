import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { BellMark } from '@/components/brand/BellMark'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Container'
import { navItems, site, subscribeItem } from '@/data/site'
import styles from './Header.module.css'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Escape closes the mobile menu and puts focus back on the Menu button.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          <BellMark className={styles.mark} />
          <span>{site.name}</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.burger} aria-hidden="true" />
          Menu
        </button>

        <nav id={menuId} aria-label="Main" className={styles.nav} data-open={menuOpen}>
          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={styles.link} onClick={closeMenu}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink to={subscribeItem.to} className={styles.cta} onClick={closeMenu}>
            {subscribeItem.label}
          </ButtonLink>
        </nav>
      </Container>
    </header>
  )
}
