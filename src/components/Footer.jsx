import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { getServices } from '../data/services'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { useTranslation } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useTranslation()
  const services = getServices(t)

  return (
    <footer className="bg-gray-900 text-gray-300 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <div className="mb-4">
              <Logo size={30} variant="light" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <LanguageSwitcher variant="light" />
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.servicesTitle}</h3>
            <ul className="space-y-2.5">
              {services.map(({ path, title }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.linksTitle}</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: t.footer.home },
                { to: '/flota', label: t.footer.ourFleet },
                { to: '/kontakt', label: t.nav.contact },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">{t.footer.contactTitle}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <Phone size={16} className="mt-0.5 text-primary-400 shrink-0" />
                <span>066 571 9163</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail size={16} className="mt-0.5 text-primary-400 shrink-0" />
                <span>info@altavista.rs</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="mt-0.5 text-primary-400 shrink-0" />
                <span>Vladimira Mitrovića 10, Beograd</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <p className="text-center text-xs text-gray-500">
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
