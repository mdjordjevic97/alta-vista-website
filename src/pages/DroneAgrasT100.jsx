import { Helmet } from 'react-helmet-async'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import CTASection from '../components/CTASection'
import { getDrones } from '../data/drones'
import { useTranslation } from '../i18n/LanguageContext'

export default function DroneAgrasT100() {
  const { t } = useTranslation()
  const drone = getDrones(t).find(d => d.id === 'agras-t100')

  return (
    <>
      <Helmet>
        <title>DJI Agras T100 | Alta Vista</title>
        <meta name="description" content="DJI Agras T100 — profesionalni dron za prskanje useva. Rezervoar 100L, radna širina 13m, brzina do 13,8 m/s. Do 20 ha/sat za poljoprivrednike u Srbiji." />
        <meta property="og:title" content="DJI Agras T100 | Alta Vista" />
        <link rel="canonical" href="https://dron-alta-vista.rs/flota/agras-t100" />
      </Helmet>
      <HeroSection title={drone.name} subtitle={t.droneAgrasT100.heroSubtitle} />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src={drone.image} alt={drone.name} className="img-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">{drone.category}</span>
              </div>
              <div className="absolute -bottom-5 -right-5 w-36 h-36 bg-primary-100 rounded-2xl -z-10" />
              <div className="absolute -top-5 -left-5 w-24 h-24 bg-primary-50 rounded-2xl -z-10" />
            </div>
            <div>
              <p className="text-gray-600 leading-relaxed mb-8">{drone.description}</p>
              <h3 className="text-lg font-bold text-gray-900 mb-4">{t.droneAgrasT100.specsTitle}</h3>
              <div className="grid grid-cols-2 gap-3">
                {drone.specs.map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{label}</p>
                    <p className="text-sm font-bold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">{t.droneAgrasT100.highlightsTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {drone.highlights.map(item => (
              <div key={item} className="flex items-start gap-2.5 bg-white rounded-xl p-4 border border-gray-100">
                <CheckCircle size={18} className="text-primary-500 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{t.droneAgrasT100.useCasesTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-1 max-w-xl mx-auto gap-8">
            {t.droneAgrasT100.useCases.map(uc => (
              <div key={uc.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{uc.title}</h3>
                <p className="text-gray-600 mb-6">{uc.description}</p>
                <Link to={uc.link} className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                  {t.common.learnMore}
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection title={t.droneAgrasT100.ctaTitle} description={t.droneAgrasT100.ctaDesc} buttonText={t.droneAgrasT100.ctaButton} />
    </>
  )
}
