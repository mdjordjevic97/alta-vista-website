import { Helmet } from 'react-helmet-async'
import { Phone, Mail } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import { useTranslation } from '../i18n/LanguageContext'

export default function Contact() {
  const { t } = useTranslation()

  const contactInfo = [
    { icon: Phone, label: t.contact.phoneLabel, value: '066 571 9163', href: 'tel:+381665719163' },
    { icon: Mail, label: t.contact.emailLabel, value: 'info@dron-alta-vista.rs', href: 'mailto:info@dron-alta-vista.rs' },
  ]

  return (
    <>
      <Helmet>
        <title>Kontakt | Alta Vista</title>
        <meta name="description" content="Kontaktirajte Alta Vista za dron usluge — prskanje, mapiranje i nadzor useva. Pozovite 066 571 9163 ili pišite na info@dron-alta-vista.rs." />
        <meta property="og:title" content="Kontakt | Alta Vista" />
        <link rel="canonical" href="https://dron-alta-vista.rs/kontakt" />
      </Helmet>
      <HeroSection title={t.contact.heroTitle} subtitle={t.contact.heroSubtitle} />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-sm mx-auto space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-100 rounded-2xl hover:border-primary-200 hover:bg-primary-50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-200 transition-colors">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</p>
                  <p className="font-semibold text-gray-900 text-lg">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
