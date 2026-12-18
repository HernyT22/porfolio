import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import './TopBar.css'

type Props = {
  variant?: 'home' | 'case'
}

const navItems = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'stack', label: 'Stack' },
  { id: 'contacto', label: 'Contacto' },
]

export default function TopBar({ variant = 'home' }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(variant === 'home' ? navItems.map((n) => n.id) : [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`topbar ${scrolled ? 'is-scrolled' : ''}${menuOpen ? ' has-menu-open' : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <div className="topbar__inner container">
        {variant === 'case' ? (
          <a className="topbar__back" href="/#proyectos">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Volver a proyectos</span>
          </a>
        ) : (
          <a className="topbar__brand" href="#inicio" aria-label="Ir al inicio">
            <span className="topbar__dot" aria-hidden="true" />
            <span className="topbar__wordmark">{site.brand}</span>
          </a>
        )}

        {variant === 'home' ? (
          <>
            <button
              type="button"
              className={`topbar__menu-toggle${menuOpen ? ' is-open' : ''}`}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="topbar-primary-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="topbar__menu-line" aria-hidden="true" />
              <span className="topbar__menu-line" aria-hidden="true" />
              <span className="topbar__menu-line" aria-hidden="true" />
            </button>
            <nav
              className={`topbar__nav${menuOpen ? ' is-open' : ''}`}
              id="topbar-primary-nav"
              aria-label="Principal"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  className={`topbar__link${active === item.id ? ' is-active' : ''}`}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                className="topbar__cv"
                href={site.cvPath}
                download="CV_Hernan_Guevara.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                <span className="topbar__cv-label">Descargar CV</span>
                <span className="topbar__cv-label topbar__cv-label--short">CV</span>
              </a>
            </nav>
          </>
        ) : (
          <a className="topbar__brand topbar__brand--right" href="/" aria-label="Inicio">
            <span className="topbar__dot" aria-hidden="true" />
            <span className="topbar__wordmark">{site.brand}</span>
          </a>
        )}
      </div>
    </header>
  )
}
