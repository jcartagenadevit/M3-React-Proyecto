import { useEffect, useRef, useState } from 'react'
import type { Page } from '../types/ticket'
import Icon from './Icon'
import './Header.css'

interface HeaderProps {
  currentPage: Page
  ticketCount: number
  onNavigate: (page: Page) => void
}

const NAV_ITEMS: { page: Page; label: string }[] = [
  { page: 'landing', label: 'Home' },
  { page: 'services', label: 'Services' },
  { page: 'industries', label: 'Industries' },
  { page: 'certifications', label: 'Certifications' },
  { page: 'create', label: 'Report an Issue' },
  { page: 'dashboard', label: 'Dashboard' },
]

const NAV_ID = 'primary-nav'
// Must match the breakpoint in Header.css where the toggle is hidden.
const DESKTOP_QUERY = '(min-width: 1024px)'

function Header({ currentPage, ticketCount, onNavigate }: HeaderProps) {
  // Disclosure state for the mobile menu (ignored by CSS at desktop widths).
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia(DESKTOP_QUERY)
    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleViewportChange)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleViewportChange)
    }
  }, [menuOpen])

  function handleNavigate(page: Page) {
    setMenuOpen(false)
    onNavigate(page)
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <button
          type="button"
          className="site-header__brand"
          onClick={() => handleNavigate('landing')}
          aria-label="TechFix Agenda, go to home page"
        >
          <span className="site-header__logo" aria-hidden="true">
            <Icon name="wrench" size={18} />
          </span>
          <span className="site-header__name">TechFix Agenda</span>
        </button>

        <button
          ref={toggleRef}
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls={NAV_ID}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>

        <nav
          id={NAV_ID}
          className={`site-header__nav${menuOpen ? ' site-header__nav--open' : ''}`}
          aria-label="Main"
        >
          <ul className="site-header__list">
            {NAV_ITEMS.map((item) => {
              const isActive = item.page === currentPage
              return (
                <li key={item.page}>
                  <button
                    type="button"
                    className={`site-header__link${isActive ? ' site-header__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavigate(item.page)}
                  >
                    {item.label}
                    {item.page === 'dashboard' && ticketCount > 0 && (
                      <span className="site-header__count">
                        {ticketCount}
                        <span className="sr-only"> tickets</span>
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
