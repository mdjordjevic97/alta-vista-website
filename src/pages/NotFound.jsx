import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <section className="py-24 sm:py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-7xl sm:text-8xl font-bold text-primary-600 mb-4">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          {t.notFound.title}
        </h1>
        <p className="text-gray-500 max-w-md mx-auto mb-10">
          {t.notFound.description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <Home size={18} />
            {t.notFound.homeButton}
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 text-gray-600 border border-gray-200 px-7 py-3.5 rounded-xl font-medium hover:bg-gray-50 transition-all"
          >
            <ArrowLeft size={18} />
            {t.notFound.backButton}
          </button>
        </div>
      </div>
    </section>
  )
}
