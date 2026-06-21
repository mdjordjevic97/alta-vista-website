import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTASection({
  title = 'Spremni da unapredite svoju poljoprivredu?',
  description = 'Kontaktirajte nas danas za besplatnu konsultaciju i saznajte kako naši dronovi mogu pomoći vašem gazdinstvu.',
  buttonText = 'Zakažite konsultaciju',
  buttonLink = '/kontakt',
}) {
  return (
    <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />
      </div>
      <div className="absolute -right-24 -top-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -left-24 -bottom-24 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">{title}</h2>
        <p className="text-primary-100 max-w-2xl mx-auto mb-8 text-base sm:text-lg">{description}</p>
        <Link
          to={buttonLink}
          className="inline-flex items-center gap-2 bg-white text-primary-700 px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          {buttonText}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}
