import { Helmet } from 'react-helmet-async'
import { Navigate, useParams, Link } from 'react-router-dom'
import { CheckCircle, ArrowRight, Phone } from 'lucide-react'
import CTASection from '../components/CTASection'
import { locations, crops, diseases, seoServicesMeta } from '../data/locations'
import { images } from '../data/images'

const BASE_URL = 'https://dron-alta-vista.rs'

const serviceImages = {
  prskanje: images.droneSpraying,
  mapiranje: images.ndviField,
  nadzor: images.aerialField,
  modeliranje: images.building3d,
}

const stats = [
  { value: '20 ha/h', label: 'brzina tretmana' },
  { value: '2,5 cm', label: 'RTK preciznost' },
  { value: '24h', label: 'odziv na upit' },
  { value: '5 jezika', label: 'komunikacija' },
]

function HeroBlock({ supertitle, h1Main, h1Accent, subtitle, heroImg }) {
  return (
    <section className="relative min-h-[480px] flex items-center overflow-hidden bg-gray-900">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="w-full h-full object-cover opacity-40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-white">
        <p className="text-primary-400 font-semibold text-sm tracking-widest uppercase mb-4">{supertitle}</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          {h1Main}
          {h1Accent && <span className="block text-primary-400">{h1Accent}</span>}
        </h1>
        <p className="text-lg text-gray-200 max-w-2xl mb-8">{subtitle}</p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/kontakt"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Kontaktirajte nas
            <ArrowRight size={18} />
          </Link>
          <a
            href="tel:+381665719163"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-colors border border-white/20"
          >
            <Phone size={18} />
            066 571 9163
          </a>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection({ service, heroImg, aboutTitle, aboutText, linkLabel }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
              O usluzi
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{aboutTitle}</h2>
            <p className="text-gray-600 leading-relaxed mb-8">{aboutText}</p>
            <ul className="space-y-3 mb-8">
              {service.features.map(feat => (
                <li key={feat} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-primary-500 shrink-0" />
                  <span className="text-gray-700">{feat}</span>
                </li>
              ))}
            </ul>
            <Link
              to={service.path}
              className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all"
            >
              {linkLabel}
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img src={heroImg} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-5 w-36 h-36 bg-primary-100 rounded-2xl -z-10" />
            <div className="absolute -top-5 -left-5 w-24 h-24 bg-primary-50 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContextSection({ heading, title, body }) {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
            {heading}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{title}</h2>
          <p className="text-gray-600 leading-relaxed text-lg">{body}</p>
        </div>
      </div>
    </section>
  )
}

function StatsStrip() {
  return (
    <section className="py-12 bg-primary-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(s => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-white mb-1">{s.value}</p>
              <p className="text-primary-200 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Location-only page ─────────────────────────────────────────────────────

function LocationPage({ service, location, usluga, slug, heroImg }) {
  const metaTitle = `${service.title} ${location.name} | Alta Vista`
  const metaDesc = `${service.title} u ${location.nameLoc} i okolini. Profesionalne dron usluge za farmere — precizno, efikasno i dostupno. Alta Vista. ☎ 066 571 9163`
  const canonical = `${BASE_URL}/${usluga}/${slug}`

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <HeroBlock
        supertitle={`${location.region} · Dron usluge`}
        h1Main={service.title}
        h1Accent={location.name}
        subtitle={service.description}
        heroImg={heroImg}
      />
      <FeaturesSection
        service={service}
        heroImg={heroImg}
        aboutTitle={`${service.shortTitle} u ${location.nameLoc}`}
        aboutText={service.description}
        linkLabel="Pogledajte stranicu usluge"
      />
      <ContextSection
        heading={`Zašto ${location.name}`}
        title="Dron usluge prilagođene ovom regionu"
        body={location.agriContext}
      />
      <StatsStrip />
      <CTASection
        title={`Zakažite ${service.shortTitle.toLowerCase()} u ${location.nameLoc}`}
        description="Pošaljite nam poruku ili nas pozovite — besplatna procena i bez obaveze."
        buttonText="Kontaktirajte nas"
      />
    </>
  )
}

// ─── Crop-only page ──────────────────────────────────────────────────────────

function CropPage({ service, crop, usluga, slug, heroImg }) {
  const cropTitle = `${service.cropVerb} ${crop.nameGen} dronom`
  const metaTitle = `${cropTitle} | Alta Vista`
  const metaDesc = `${cropTitle} — profesionalne dron usluge za farmere u Srbiji. Precizno, brzo i bez gaženja useva. Alta Vista. ☎ 066 571 9163`
  const canonical = `${BASE_URL}/${usluga}/${slug}`

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <HeroBlock
        supertitle={`${crop.name} · Dron usluge`}
        h1Main={`${service.cropVerb} ${crop.nameGen}`}
        h1Accent="dronom"
        subtitle={service.description}
        heroImg={heroImg}
      />
      <FeaturesSection
        service={service}
        heroImg={heroImg}
        aboutTitle={cropTitle}
        aboutText={crop.agriContext}
        linkLabel="Pogledajte stranicu usluge"
      />
      <ContextSection
        heading={`${crop.name} u Srbiji`}
        title={`Zašto ${service.cropVerb.toLowerCase()} ${crop.nameGen} dronom`}
        body={crop.agriContext}
      />
      <StatsStrip />
      <CTASection
        title={`Zakažite ${service.cropVerb.toLowerCase()} ${crop.nameGen}`}
        description="Pošaljite nam poruku ili nas pozovite — besplatna procena i bez obaveze."
        buttonText="Kontaktirajte nas"
      />
    </>
  )
}

// ─── Crop + City page ────────────────────────────────────────────────────────

function CropCityPage({ service, crop, location, usluga, kultura, lokacija, heroImg }) {
  const cropTitle = `${service.cropVerb} ${crop.nameGen} dronom`
  const metaTitle = `${cropTitle} — ${location.name} | Alta Vista`
  const metaDesc = `${cropTitle} u ${location.nameLoc} i okolini. Profesionalne dron usluge za farmere — precizno, efikasno i dostupno. Alta Vista. ☎ 066 571 9163`
  const canonical = `${BASE_URL}/${usluga}/${kultura}/${lokacija}`

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <HeroBlock
        supertitle={`${location.region} · ${crop.name}`}
        h1Main={`${service.cropVerb} ${crop.nameGen} dronom`}
        h1Accent={location.name}
        subtitle={`${service.description} Pokrivamo ${location.nameLoc} i okolinu.`}
        heroImg={heroImg}
      />
      <FeaturesSection
        service={service}
        heroImg={heroImg}
        aboutTitle={`${service.cropVerb} ${crop.nameGen} u ${location.nameLoc}`}
        aboutText={crop.agriContext}
        linkLabel="Pogledajte stranicu usluge"
      />

      {/* Two-column context: crop + location */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
                O kulturi
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {crop.name[0].toUpperCase() + crop.name.slice(1)} i dron tretmani
              </h3>
              <p className="text-gray-600 leading-relaxed">{crop.agriContext}</p>
            </div>
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
                O regionu
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Poljoprivreda u {location.nameLoc}
              </h3>
              <p className="text-gray-600 leading-relaxed">{location.agriContext}</p>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip />
      <CTASection
        title={`Zakažite ${service.cropVerb.toLowerCase()} ${crop.nameGen} u ${location.nameLoc}`}
        description="Pošaljite nam poruku ili nas pozovite — besplatna procena i bez obaveze."
        buttonText="Kontaktirajte nas"
      />
    </>
  )
}

// ─── Disease-only page ───────────────────────────────────────────────────────

function DiseasePage({ service, disease, usluga, slug, heroImg }) {
  const title = `${disease.verb} ${disease.nameGen} dronom`
  const metaTitle = `${title} | Alta Vista`
  const metaDesc = `${title} — profesionalne dron usluge u Srbiji. Precizno, brzo i efikasno. Alta Vista. ☎ 066 571 9163`
  const canonical = `${BASE_URL}/${usluga}/${slug}`

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <HeroBlock
        supertitle={`${disease.name} · Dron zaštita`}
        h1Main={`${disease.verb} ${disease.nameGen}`}
        h1Accent="dronom"
        subtitle={service.description}
        heroImg={heroImg}
      />
      <FeaturesSection
        service={service}
        heroImg={heroImg}
        aboutTitle={title}
        aboutText={disease.agriContext}
        linkLabel="Pogledajte stranicu usluge"
      />
      <ContextSection
        heading="O bolesti / štetočini"
        title={`Zašto ${disease.verb.toLowerCase()} ${disease.nameGen} dronom`}
        body={disease.agriContext}
      />
      <StatsStrip />
      <CTASection
        title={`Zakažite ${disease.verb.toLowerCase()} ${disease.nameGen}`}
        description="Pošaljite nam poruku ili nas pozovite — besplatna procena i bez obaveze."
        buttonText="Kontaktirajte nas"
      />
    </>
  )
}

// ─── Disease + City page ─────────────────────────────────────────────────────

function DiseaseCityPage({ service, disease, location, usluga, kultura, lokacija, heroImg }) {
  const title = `${disease.verb} ${disease.nameGen} dronom`
  const metaTitle = `${title} — ${location.name} | Alta Vista`
  const metaDesc = `${title} u ${location.nameLoc} i okolini. Profesionalne dron usluge — precizno i brzo. Alta Vista. ☎ 066 571 9163`
  const canonical = `${BASE_URL}/${usluga}/${kultura}/${lokacija}`

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <HeroBlock
        supertitle={`${location.region} · ${disease.name}`}
        h1Main={`${disease.verb} ${disease.nameGen} dronom`}
        h1Accent={location.name}
        subtitle={`${service.description} Pokrivamo ${location.nameLoc} i okolinu.`}
        heroImg={heroImg}
      />
      <FeaturesSection
        service={service}
        heroImg={heroImg}
        aboutTitle={`${title} u ${location.nameLoc}`}
        aboutText={disease.agriContext}
        linkLabel="Pogledajte stranicu usluge"
      />

      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
                O bolesti
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {disease.name[0].toUpperCase() + disease.name.slice(1)}
              </h3>
              <p className="text-gray-600 leading-relaxed">{disease.agriContext}</p>
            </div>
            <div>
              <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-3">
                O regionu
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Poljoprivreda u {location.nameLoc}
              </h3>
              <p className="text-gray-600 leading-relaxed">{location.agriContext}</p>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip />
      <CTASection
        title={`Zakažite ${disease.verb.toLowerCase()} ${disease.nameGen} u ${location.nameLoc}`}
        description="Pošaljite nam poruku ili nas pozovite — besplatna procena i bez obaveze."
        buttonText="Kontaktirajte nas"
      />
    </>
  )
}

// ─── Main component ──────────────────────────────────────────────────────────

export default function SEOLanding() {
  const { usluga, slug, kultura, lokacija } = useParams()

  const service = seoServicesMeta.find(s => s.id === usluga)
  if (!service) return <Navigate to="*" replace />

  const heroImg = serviceImages[usluga] || images.aerialField

  // 3-segment: crop/disease + city
  if (kultura && lokacija) {
    const location = locations.find(l => l.id === lokacija)
    if (!location) return <Navigate to="*" replace />

    const crop = crops.find(c => c.id === kultura)
    if (crop) {
      if (!crop.services.includes(usluga)) return <Navigate to="*" replace />
      return <CropCityPage service={service} crop={crop} location={location} usluga={usluga} kultura={kultura} lokacija={lokacija} heroImg={heroImg} />
    }

    const disease = diseases.find(d => d.id === kultura)
    if (disease) {
      if (!disease.services.includes(usluga)) return <Navigate to="*" replace />
      return <DiseaseCityPage service={service} disease={disease} location={location} usluga={usluga} kultura={kultura} lokacija={lokacija} heroImg={heroImg} />
    }

    return <Navigate to="*" replace />
  }

  // 2-segment: location, crop, or disease
  const location = locations.find(l => l.id === slug)
  if (location) {
    return <LocationPage service={service} location={location} usluga={usluga} slug={slug} heroImg={heroImg} />
  }

  const crop = crops.find(c => c.id === slug)
  if (crop) {
    if (!crop.services.includes(usluga)) return <Navigate to="*" replace />
    return <CropPage service={service} crop={crop} usluga={usluga} slug={slug} heroImg={heroImg} />
  }

  const disease = diseases.find(d => d.id === slug)
  if (disease) {
    if (!disease.services.includes(usluga)) return <Navigate to="*" replace />
    return <DiseasePage service={service} disease={disease} usluga={usluga} slug={slug} heroImg={heroImg} />
  }

  return <Navigate to="*" replace />
}
