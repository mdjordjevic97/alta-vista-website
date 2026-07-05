import { useState, useRef, useEffect } from 'react'
import { useTranslation } from '../i18n/LanguageContext'

function Flag({ code, size = 20 }) {
  const flags = {
    sr: (
      <svg viewBox="0 0 36 24" width={size} height={size * 2/3}>
        <rect width="36" height="8" fill="#C6363C"/>
        <rect y="8" width="36" height="8" fill="#0C4076"/>
        <rect y="16" width="36" height="8" fill="#FFFFFF"/>
      </svg>
    ),
    en: (
      <svg viewBox="0 0 60 30" width={size} height={size / 2}>
        <rect width="60" height="30" fill="#012169"/>
        <path d="M0 0L60 30M60 0L0 30" stroke="#FFF" strokeWidth="6"/>
        <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="4" clipPath="url(#t)"/>
        <clipPath id="t"><path d="M30 0v15H0v-1zM30 30v-15H60v1zM0 30h30v-15H1zM60 0H30v15h29z"/></clipPath>
        <path d="M30 0v30M0 15h60" stroke="#FFF" strokeWidth="10"/>
        <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6"/>
      </svg>
    ),
    hu: (
      <svg viewBox="0 0 36 24" width={size} height={size * 2/3}>
        <rect width="36" height="8" fill="#CE2939"/>
        <rect y="8" width="36" height="8" fill="#FFFFFF"/>
        <rect y="16" width="36" height="8" fill="#477050"/>
      </svg>
    ),
    sk: (
      <svg viewBox="0 0 36 24" width={size} height={size * 2/3}>
        <rect width="36" height="8" fill="#FFFFFF"/>
        <rect y="8" width="36" height="8" fill="#0B4EA2"/>
        <rect y="16" width="36" height="8" fill="#EE1C25"/>
        <path d="M4 6 C4 6 4 4 4 3 C4 1.5 6 1.5 6 3 L6 4 C6 4 8 3.5 8 3 C8 1.5 10 1.5 10 3 L10 4 C10 4 12 3.5 12 3 C12 1.5 14 1.5 14 3 C14 4 14 6 14 6 C14 9 9 12 9 14 C9 12 4 9 4 6Z" fill="#FFFFFF" opacity="0.9"/>
        <path d="M7.5 5 L9 3.5 L10.5 5 L9 6.5Z" fill="#0B4EA2"/>
        <path d="M9 5.5 L9 9 M7.5 7 L10.5 7" stroke="#FFFFFF" strokeWidth="0.8"/>
      </svg>
    ),
    ro: (
      <svg viewBox="0 0 36 24" width={size} height={size * 2/3}>
        <rect x="0" width="12" height="24" fill="#002B7F"/>
        <rect x="12" width="12" height="24" fill="#FCD116"/>
        <rect x="24" width="12" height="24" fill="#CE1126"/>
      </svg>
    ),
  }

  return (
    <span className="inline-flex rounded-sm overflow-hidden shadow-sm ring-1 ring-black/10">
      {flags[code]}
    </span>
  )
}

export default function LanguageSwitcher({ variant = 'dark' }) {
  const { lang, setLang, languages } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const btnClass = variant === 'light'
    ? 'hover:bg-white/10'
    : 'hover:bg-gray-100'

  const menuClass = variant === 'light'
    ? 'bg-gray-800 border-gray-700'
    : 'bg-white border-gray-100 shadow-xl'

  const itemBase = variant === 'light'
    ? 'text-gray-300 hover:text-white hover:bg-white/10'
    : 'text-gray-600 hover:text-primary-700 hover:bg-gray-50'

  const itemActive = variant === 'light'
    ? 'text-white bg-white/10'
    : 'text-primary-700 bg-primary-50'

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center p-1.5 rounded-lg transition-colors ${btnClass}`}
        aria-label="Language"
      >
        <Flag code={lang} size={24} />
      </button>

      {open && (
        <div className={`absolute right-0 top-full mt-1.5 w-44 rounded-xl border py-1.5 z-50 ${menuClass}`}>
          {languages.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => { setLang(l.code); setOpen(false) }}
              className={`flex items-center gap-3 w-full px-3.5 py-2 text-sm transition-colors ${
                l.code === lang ? itemActive : itemBase
              }`}
            >
              <Flag code={l.code} size={22} />
              <span>{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
