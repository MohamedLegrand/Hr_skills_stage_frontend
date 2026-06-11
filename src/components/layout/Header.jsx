import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Accueil',           href: '#accueil' },
  { label: 'Fonctionnalités',   href: '#fonctionnalites' },
  { label: 'Comment ça marche', href: '#acteurs' },
  { label: 'À propos',          href: '#stats' },
]

export default function Header() {
  const [menuOuvert, setMenuOuvert]     = useState(false)
  const [sectionActive, setSectionActive] = useState('accueil')
  const [scrolled, setScrolled]         = useState(false)

  // Ombre dynamique selon le scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Détection de la section visible
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''))
    const observers = ids.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setSectionActive(id) },
        { rootMargin: '-45% 0px -45% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach((o) => o?.disconnect())
  }, [])

  const naviguerVers = (href) => {
    setMenuOuvert(false)
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b transition-all duration-200
        ${scrolled ? 'border-gray-200 shadow-md' : 'border-gray-100 shadow-none'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <button
            onClick={() => naviguerVers('#accueil')}
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Retour à l'accueil"
          >
            <img
              src="/images/logo.jpeg"
              alt="HR-Skills Logo"
              className="w-9 h-9 rounded-lg object-cover"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-primary-900 font-bold text-base">HR-Skills</span>
              <span className="text-gray-400 text-xs font-medium tracking-wide">Stage Platform</span>
            </div>
          </button>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '')
              const actif = sectionActive === id
              return (
                <button
                  key={href}
                  onClick={() => naviguerVers(href)}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150
                    ${actif
                      ? 'text-primary'
                      : 'text-gray-500 hover:text-primary hover:bg-primary-50'
                    }`}
                >
                  {label}
                  {actif && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary" />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Boutons CTA desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/connexion"
              className="px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary-50 transition-colors"
            >
              Connexion
            </Link>
            <Link
              to="/inscription"
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-700 transition-colors"
            >
              S'inscrire
            </Link>
          </div>

          {/* Bouton burger mobile */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOuvert(!menuOuvert)}
            aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOuvert}
          >
            {menuOuvert ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Menu mobile */}
        {menuOuvert && (
          <div className="md:hidden py-3 border-t border-gray-100">
            <nav className="flex flex-col">
              {NAV_LINKS.map(({ label, href }) => {
                const id = href.replace('#', '')
                const actif = sectionActive === id
                return (
                  <button
                    key={href}
                    onClick={() => naviguerVers(href)}
                    className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${actif
                        ? 'text-primary bg-primary-50'
                        : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                      }`}
                  >
                    {label}
                  </button>
                )
              })}
            </nav>
            <div className="flex gap-3 pt-3 border-t border-gray-100 mt-2">
              <Link
                to="/connexion"
                onClick={() => setMenuOuvert(false)}
                className="flex-1 text-center px-4 py-2 text-sm font-medium text-primary border border-primary rounded-lg hover:bg-primary-50 transition-colors"
              >
                Connexion
              </Link>
              <Link
                to="/inscription"
                onClick={() => setMenuOuvert(false)}
                className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-700 transition-colors"
              >
                S'inscrire
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
