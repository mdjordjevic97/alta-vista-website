import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/HeroSection'
import FeatureItem from '../components/FeatureItem'
import CTASection from '../components/CTASection'
import { getServices } from '../data/services'
import { images } from '../data/images'
import { Droplets, Leaf, Wheat } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'

const icons = [Droplets, Leaf, Wheat]

export default function Spraying() {
  const { t } = useTranslation()
  const service = getServices(t).find(s => s.id === 'prskanje')

  return (
    <>
      <Helmet>
        <title>{service.title} | Alta Vista</title>
        <meta name="description" content={service.heroSubtitle} />
        <meta property="og:title" content={`${service.title} | Alta Vista`} />
        <meta property="og:description" content={service.heroSubtitle} />
        <link rel="canonical" href="https://dron-alta-vista.rs/prskanje" />
      </Helmet>
      <HeroSection title={service.title} subtitle={service.heroSubtitle} ctaText={t.spraying.ctaText} ctaLink="/kontakt" />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative lg:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src={images.droneSpraying} alt="" className="img-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 w-36 h-36 bg-blue-100 rounded-2xl -z-10" />
              <div className="absolute -top-5 -right-5 w-24 h-24 bg-blue-50 rounded-2xl -z-10" />
              <div className="absolute -bottom-3 right-6 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 animate-float">
                <p className="text-xs text-gray-500">{t.spraying.badge}</p>
                <p className="text-lg font-bold text-primary-600">{t.spraying.badgeValue}</p>
              </div>
            </div>
            <div className="lg:order-1">
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.aboutService}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{t.spraying.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{t.spraying.p1}</p>
              <p className="text-gray-600 leading-relaxed">{t.spraying.p2}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.capabilities}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{t.spraying.treatmentTypes}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.features.map((feature, i) => (
              <FeatureItem key={feature.title} icon={icons[i]} title={feature.title} description={feature.description} />
            ))}
          </div>
        </div>
      </section>
      <section className="relative h-64 sm:h-72 overflow-hidden">
        <img src={images.droneFlying} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary-900/60" />
      </section>
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.benefits}</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">{t.spraying.benefitsTitle}</h2>
            <div className="space-y-4">
              {t.spraying.benefits.map(item => (
                <div key={item} className="flex items-start gap-3 bg-white rounded-lg border border-gray-100 p-4">
                  <span className="w-2 h-2 rounded-full bg-primary-500 mt-2 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection title={t.spraying.ctaTitle} description={t.spraying.ctaDesc} buttonText={t.spraying.ctaButton} />
    </>
  )
}
