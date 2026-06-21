import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function HeroSection({ title, subtitle, ctaText, ctaLink, large = false }) {
  return (
    <section
      className={`relative overflow-hidden ${
        large
          ? 'bg-gradient-to-br from-primary-950 via-primary-900 to-primary-700 py-28 sm:py-36 lg:py-44'
          : 'bg-gradient-to-r from-primary-800 to-primary-600 py-16 sm:py-20 lg:py-24'
      }`}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        {large && (
          <>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-primary-400/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
          </>
        )}
        {!large && (
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/5 rounded-full blur-2xl" />
        )}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {large && (
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            <span className="text-primary-200 text-sm font-medium">Profesionalne dron usluge za poljoprivredu</span>
          </div>
        )}
        <h1
          className={`font-bold text-white leading-tight animate-fade-in-up ${
            large
              ? 'text-4xl sm:text-5xl lg:text-7xl max-w-5xl mx-auto tracking-tight'
              : 'text-3xl sm:text-4xl lg:text-5xl max-w-3xl mx-auto'
          }`}
        >
          {title}
        </h1>
        <p
          className={`mt-6 text-primary-100/90 max-w-2xl mx-auto animate-fade-in-up animate-delay-100 ${
            large ? 'text-lg sm:text-xl leading-relaxed' : 'text-base sm:text-lg'
          }`}
        >
          {subtitle}
        </p>
        {ctaText && ctaLink && (
          <div className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-200`}>
            <Link
              to={ctaLink}
              className="inline-flex items-center gap-2 bg-white text-primary-700 px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-all shadow-lg shadow-black/10 hover:shadow-xl hover:-translate-y-0.5"
            >
              {ctaText}
              <ArrowRight size={18} />
            </Link>
            {large && (
              <Link
                to="/flota"
                className="inline-flex items-center gap-2 text-white/90 border border-white/25 px-7 py-3.5 rounded-xl font-medium hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                Pogledajte našu flotu
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
