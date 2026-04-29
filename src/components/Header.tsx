import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { nav } from '../data/site'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const isHome = location.pathname === '/'
  const transparent = isHome && !scrolled && !open
  const onDark = !transparent

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur shadow-card'
      }`}
    >
      <div className="container-px flex items-center justify-between py-4">
        <Link to="/" aria-label="Início">
          <Logo variant={transparent ? 'light' : 'dark'} />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-display font-semibold text-sm tracking-wide transition-colors ${
                  transparent
                    ? isActive
                      ? 'text-brand-orange'
                      : 'text-white/90 hover:text-white'
                    : isActive
                    ? 'text-brand-orange'
                    : 'text-brand-navy hover:text-brand-orange'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/doe"
            className={`btn-primary !px-6 !py-2.5 text-sm ${
              transparent ? 'shadow-none' : ''
            }`}
          >
            Doar agora
          </Link>
        </div>

        <button
          className={`lg:hidden p-2 ${transparent ? 'text-white' : 'text-brand-navy'}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-brand-navy/10">
          <div className="container-px py-6 flex flex-col gap-4">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-display font-semibold py-2 ${isActive ? 'text-brand-orange' : 'text-brand-navy'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/doe" className="btn-primary mt-2">
              Doar agora
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
