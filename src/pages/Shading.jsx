import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/HeroSection'
import FeatureItem from '../components/FeatureItem'
import CTASection from '../components/CTASection'
import { getServices } from '../data/services'
import { images } from '../data/images'
import { Thermometer, Shield, CalendarRange, Settings } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'

const icons = [Thermometer, Shield, CalendarRange, Settings]

export default function Shading() {
  const { t } = useTranslation()
  const service = getServices(t).find(s => s.id === 'sencenje')

  return (
    <>
      <Helmet>
        <title>{service.title} | Alta Vista</title>
        <meta name="description" content={service.heroSubtitle} />
        <meta property="og:title" content={`${service.title} | Alta Vista`} />
        <meta property="og:description" content={service.heroSubtitle} />
        <link rel="canonical" href="https://dron-alta-vista.rs/sencenje" />
      </Helmet>
      <HeroSection title={service.title} subtitle={service.heroSubtitle} ctaText={t.shading.ctaText} ctaLink="/kontakt" />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.aboutService}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{t.shading.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{t.shading.p1}</p>
              <p className="text-gray-600 leading-relaxed">{t.shading.p2}</p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src={images.greenhouse} alt="" className="img-cover" />
              </div>
              <div className="absolute -bottom-5 -right-5 w-36 h-36 bg-orange-100 rounded-2xl -z-10" />
              <div className="absolute -top-5 -left-5 w-24 h-24 bg-orange-50 rounded-2xl -z-10" />
              <div className="absolute -bottom-3 left-6 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 animate-float">
                <p className="text-xs text-gray-500">{t.shading.badge}</p>
                <p className="text-lg font-bold text-primary-600">{t.shading.badgeValue}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.capabilities}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{t.shading.whatWeOffer}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature, i) => (
              <FeatureItem key={feature.title} icon={icons[i]} title={feature.title} description={feature.description} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.benefits}</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">{t.shading.benefitsTitle}</h2>
            <div className="space-y-4">
              {t.shading.benefits.map(item => (
                <div key={item} className="flex items-start gap-3 bg-white rounded-lg border border-gray-100 p-4">
                  <span className="w-2 h-2 rounded-full bg-primary-500 mt-2 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection title={t.shading.ctaTitle} description={t.shading.ctaDesc} buttonText={t.shading.ctaButton} />
    </>
  )
}
