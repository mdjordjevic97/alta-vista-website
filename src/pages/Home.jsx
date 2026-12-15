import { Helmet } from 'react-helmet-async'
import { Target, Users, Zap, Headphones, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'
import { getServices } from '../data/services'
import { images } from '../data/images'
import { useTranslation } from '../i18n/LanguageContext'

const whyIcons = [Target, Users, Zap, Headphones]

export default function Home() {
  const { t } = useTranslation()
  const services = getServices(t)

  return (
    <>
      <Helmet>
        <title>Alta Vista — Dron usluge za poljoprivrednike | Prskanje, mapiranje, nadzor</title>
        <meta name="description" content="Profesionalne dron usluge za farmere u Vojvodini i Srbiji — prskanje useva, multispektralna analiza, periodični nadzor i 3D modeliranje. Pozovite 066 571 9163." />
        <meta property="og:title" content="Alta Vista — Dron usluge za poljoprivrednike" />
        <meta property="og:description" content="Prskanje useva, multispektralna analiza i nadzor dronom za farmere u Srbiji." />
        <link rel="canonical" href="https://dron-alta-vista.rs/" />
      </Helmet>
      <section className="relative overflow-hidden bg-gray-900 py-28 sm:py-36 lg:py-44">
        <img src={images.heroHome} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/90 via-primary-900/80 to-primary-800/70" />
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-primary-400/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            <span className="text-primary-200 text-sm font-medium">{t.home.heroBadge}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight max-w-5xl mx-auto tracking-tight animate-fade-in-up">{t.home.heroTitle}</h1>
          <p className="mt-6 text-lg sm:text-xl text-primary-100/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-100">{t.home.heroSubtitle}</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-200">
            <Link to="/kontakt" className="inline-flex items-center gap-2 bg-white text-primary-700 px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-all shadow-lg shadow-black/10 hover:shadow-xl hover:-translate-y-0.5">
              {t.home.ctaContact}
              <ArrowRight size={18} />
            </Link>
            <Link to="/flota" className="inline-flex items-center gap-2 text-white/90 border border-white/25 px-7 py-3.5 rounded-xl font-medium hover:bg-white/10 transition-all backdrop-blur-sm">
              {t.home.ctaFleet}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src={images.droneOverField} alt="" className="img-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary-100 rounded-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-28 h-28 bg-primary-50 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 left-8 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 animate-float">
                <p className="text-xs text-gray-500">{t.home.coverageLabel}</p>
                <p className="text-lg font-bold text-primary-600">{t.home.coverageValue}</p>
              </div>
            </div>
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.home.aboutLabel}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{t.home.aboutTitle}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{t.home.aboutP1}</p>
              <p className="text-gray-600 leading-relaxed mb-8">{t.home.aboutP2}</p>
              <Link to="/flota" className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 hover:gap-3 transition-all">
                {t.home.aboutLink}
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute -left-48 top-0 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.home.servicesLabel}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.home.servicesTitle}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">{t.home.servicesSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} icon={service.icon} title={service.title} description={service.shortDescription} link={service.path} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-72 sm:h-80 lg:h-96 overflow-hidden">
        <img src={images.aerialField} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-800/60 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-lg">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">{t.home.aerialTitle}</h2>
              <p className="text-primary-100 text-base sm:text-lg">{t.home.aerialSubtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute -right-32 -top-32 w-96 h-96 bg-primary-100/50 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.home.whyLabel}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.home.whyTitle}</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">{t.home.whySubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.home.whyUs.map(({ title, description }, i) => {
              const Icon = whyIcons[i]
              return (
                <div key={title} className="text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-md text-primary-600 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary-200">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
            </div>
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-primary-500/30 rounded-full blur-3xl" />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">{t.home.ctaTitle}</h2>
                <p className="text-primary-200 text-base sm:text-lg leading-relaxed">{t.home.ctaSubtitle}</p>
              </div>
              <div className="flex flex-col sm:flex-row lg:justify-end gap-4">
                <Link to="/kontakt" className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-all shadow-lg hover:-translate-y-0.5">
                  {t.home.ctaButton}
                  <ArrowRight size={18} />
                </Link>
                <Link to="/flota" className="inline-flex items-center justify-center gap-2 text-white border border-white/25 px-7 py-3.5 rounded-xl font-medium hover:bg-white/10 transition-all">
                  {t.home.ctaFleetButton}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
