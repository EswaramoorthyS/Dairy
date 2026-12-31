import { Suspense, useEffect, useRef, type RefObject } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import styles from './Layout.module.css'

/** Page shell shared by every route: skip link, header, page content, footer. */
export function Layout() {
  const mainRef = useRef<HTMLElement>(null)
  useFocusOnPageChange(mainRef)

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>
      <Header />
      <main ref={mainRef} id="main" tabIndex={-1} className={styles.main}>
        {/* Inner pages load on first visit; this holds their space meanwhile */}
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

/**
 * After moving to another page, put keyboard and screen reader focus at the
 * start of the new page's content, as a full page load would. Without this,
 * focus stays on the link that was used (or is lost when the phone menu closes).
 * Links to a #section are left to useScrollToHash, which focuses that section.
 */
function useFocusOnPageChange(mainRef: RefObject<HTMLElement | null>) {
  const { pathname, hash } = useLocation()
  const lastPathname = useRef(pathname)

  useEffect(() => {
    if (pathname === lastPathname.current) return
    lastPathname.current = pathname
    if (!hash) mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash, mainRef])
}

function PageLoading() {
  return (
    <div className={styles.loading} role="status">
      <span className="visually-hidden">Loading the page</span>
    </div>
  )
}
