import { Helmet } from 'react-helmet-async'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import CTASection from '../components/CTASection'
import { getDrones } from '../data/drones'
import { images } from '../data/images'
import { useTranslation } from '../i18n/LanguageContext'

function DroneCard({ drone, reverse, learnMoreLabel }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
      <div className={reverse ? 'lg:order-2' : ''}>
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <img src={drone.image} alt={drone.name} className="img-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="absolute top-4 left-4">
            <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">{drone.category}</span>
          </div>
          <div className={`absolute -bottom-5 ${reverse ? '-left-5' : '-right-5'} w-36 h-36 bg-primary-100 rounded-2xl -z-10`} />
          <div className={`absolute -top-5 ${reverse ? '-right-5' : '-left-5'} w-24 h-24 bg-primary-50 rounded-2xl -z-10`} />
        </div>
      </div>
      <div className={reverse ? 'lg:order-1' : ''}>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">{drone.name}</h2>
        <p className="text-gray-600 leading-relaxed mb-8">{drone.description}</p>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {drone.specs.map(({ label, value }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{label}</p>
              <p className="text-sm font-bold text-gray-900">{value}</p>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {drone.highlights.map(item => (
            <div key={item} className="flex items-start gap-2.5">
              <CheckCircle size={18} className="text-primary-500 mt-0.5 shrink-0" />
              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
        {drone.path && (
          <div className="mt-6">
            <Link to={drone.path} className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
              {learnMoreLabel}
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Fleet() {
  const { t } = useTranslation()
  const drones = getDrones(t)

  return (
    <>
      <Helmet>
        <title>Flota dronova | Alta Vista</title>
        <meta name="description" content="DJI Agras T100 za prskanje i DJI Mavic 3 Multispectral za mapiranje i analizu — profesionalna flota dronova za poljoprivredu." />
        <meta property="og:title" content="Flota dronova | Alta Vista" />
        <link rel="canonical" href="https://dron-alta-vista.rs/flota" />
      </Helmet>
      <HeroSection title={t.fleet.heroTitle} subtitle={t.fleet.heroSubtitle} />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {drones.map((drone, i) => (
            <DroneCard key={drone.id} drone={drone} reverse={i % 2 === 1} learnMoreLabel={t.common.learnMore} />
          ))}
        </div>
      </section>
      <section className="relative h-72 sm:h-80 overflow-hidden">
        <img src={images.droneFlying} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 via-primary-900/60 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-lg">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">{t.fleet.proEquip}</h2>
              <p className="text-primary-100 mb-6">{t.fleet.proEquipDesc}</p>
              <Link to="/kontakt" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-white/30 transition-all">
                {t.home.ctaContact}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">Partner</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.fleet.whyDjiTitle}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">{t.fleet.whyDjiSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.fleet.djiReasons.map(({ title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection title={t.fleet.ctaTitle} description={t.fleet.ctaDesc} buttonText={t.fleet.ctaButton} />
    </>
  )
}
