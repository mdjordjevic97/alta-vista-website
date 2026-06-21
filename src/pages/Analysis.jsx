import HeroSection from '../components/HeroSection'
import FeatureItem from '../components/FeatureItem'
import CTASection from '../components/CTASection'
import { getServices } from '../data/services'
import { images } from '../data/images'
import { BarChart3, Bug, TrendingUp, Droplet } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'

const icons = [BarChart3, Bug, TrendingUp, Droplet]

export default function Analysis() {
  const { t } = useTranslation()
  const service = getServices(t).find(s => s.id === 'analiza')

  return (
    <>
      <HeroSection title={service.title} subtitle={service.heroSubtitle} ctaText={t.analysis.ctaText} ctaLink="/kontakt" />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.aboutService}</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{t.analysis.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{t.analysis.p1}</p>
              <p className="text-gray-600 leading-relaxed">{t.analysis.p2}</p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img src={images.cropRows} alt="" className="img-cover" />
              </div>
              <div className="absolute -bottom-5 -right-5 w-36 h-36 bg-emerald-100 rounded-2xl -z-10" />
              <div className="absolute -top-5 -left-5 w-24 h-24 bg-emerald-50 rounded-2xl -z-10" />
              <div className="absolute -bottom-3 left-6 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 animate-float">
                <p className="text-xs text-gray-500">{t.analysis.badge}</p>
                <p className="text-lg font-bold text-primary-600">{t.analysis.badgeValue}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.capabilities}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">{t.analysis.analysisTypes}</h2>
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
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">{t.common.capabilities}</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">{t.analysis.processTitle}</h2>
            <div className="space-y-6">
              {t.analysis.steps.map((text, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-gray-700 pt-2">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection title={t.analysis.ctaTitle} description={t.analysis.ctaDesc} buttonText={t.analysis.ctaButton} />
    </>
  )
}
