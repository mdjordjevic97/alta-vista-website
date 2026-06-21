import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageContext'

export default function ServiceCard({ icon: Icon, title, description, link, className = '' }) {
  const { t } = useTranslation()

  return (
    <Link
      to={link}
      className={`group relative block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-7 border border-gray-100 hover:border-primary-200 overflow-hidden hover:-translate-y-1 ${className}`}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 text-primary-600 flex items-center justify-center mb-5 group-hover:from-primary-600 group-hover:to-primary-500 group-hover:text-white transition-all duration-300 shadow-sm">
        <Icon size={26} />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-5">{description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 group-hover:gap-2.5 transition-all">
        {t.common.learnMore}
        <ArrowRight size={16} />
      </span>
    </Link>
  )
}
