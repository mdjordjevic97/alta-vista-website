import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { getServices, servicesMeta } from '../data/services'
import { getDrones, dronesMeta } from '../data/drones'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { useTranslation } from '../i18n/LanguageContext'

export default function Navbar() {
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [fleetOpen, setFleetOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileFleetOpen, setMobileFleetOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef(null)
  const fleetDropdownRef = useRef(null)
  const location = useLocation()

  const services = getServices(t)
  const drones = getDrones(t)
  const isServiceActive = servicesMeta.some(s => location.pathname === s.path)
  const isFleetActive = location.pathname === '/flota' || dronesMeta.some(d => d.path && location.pathname === d.path)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
      if (fleetDropdownRef.current && !fleetDropdownRef.current.contains(e.target)) {
        setFleetOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
    setFleetOpen(false)
  }, [location.pathname])

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Logo size={30} />

          <div className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`
              }
            >
              {t.nav.home}
            </NavLink>

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isServiceActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`}
              >
                {t.nav.services}
                <ChevronDown size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in-up" style={{ animationDuration: '0.15s' }}>
                  {services.map(({ path, title, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'text-primary-700 bg-primary-50'
                            : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                        }`
                      }
                    >
                      <Icon size={18} />
                      {title}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <div ref={fleetDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setFleetOpen(!fleetOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isFleetActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`}
              >
                {t.nav.fleet}
                <ChevronDown size={16} className={`transition-transform ${fleetOpen ? 'rotate-180' : ''}`} />
              </button>

              {fleetOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in-up" style={{ animationDuration: '0.15s' }}>
                  {drones.map(drone => (
                    <NavLink
                      key={drone.id}
                      to={drone.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'text-primary-700 bg-primary-50'
                            : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                        }`
                      }
                    >
                      {drone.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/kalkulator-prskanja"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`
              }
            >
              {t.nav.calculator}
            </NavLink>

            <NavLink
              to="/kontakt"
              className={({ isActive }) =>
                `inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary-700 text-white'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`
              }
            >
              {t.nav.contact}
            </NavLink>
          </div>

          <div className="hidden lg:flex items-center">
            <LanguageSwitcher />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`
              }
            >
              {t.nav.home}
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isServiceActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`}
              >
                {t.nav.services}
                <ChevronDown size={16} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary-100 pl-3">
                  {services.map(({ path, title, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'text-primary-700 bg-primary-50'
                            : 'text-gray-500 hover:text-primary-700 hover:bg-gray-50'
                        }`
                      }
                    >
                      <Icon size={16} />
                      {title}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileFleetOpen(!mobileFleetOpen)}
                className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isFleetActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`}
              >
                {t.nav.fleet}
                <ChevronDown size={16} className={`transition-transform ${mobileFleetOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileFleetOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary-100 pl-3">
                  {drones.map(drone => (
                    <NavLink
                      key={drone.id}
                      to={drone.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-sm transition-colors ${
                          isActive
                            ? 'text-primary-700 bg-primary-50'
                            : 'text-gray-500 hover:text-primary-700 hover:bg-gray-50'
                        }`
                      }
                    >
                      {drone.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/kalkulator-prskanja"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'
                }`
              }
            >
              {t.nav.calculator}
            </NavLink>

            <NavLink
              to="/kontakt"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-primary-600 hover:text-primary-700 hover:bg-gray-50'
                }`
              }
            >
              {t.nav.contact}
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  )
}
