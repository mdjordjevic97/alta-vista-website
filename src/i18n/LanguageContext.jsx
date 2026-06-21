import { createContext, useContext, useState, useEffect } from 'react'
import sr from './sr'
import en from './en'
import hu from './hu'
import sk from './sk'
import ro from './ro'

const translations = { sr, en, hu, sk, ro }

export const languages = [
  { code: 'sr', name: 'Srpski' },
  { code: 'en', name: 'English' },
  { code: 'hu', name: 'Magyar' },
  { code: 'sk', name: 'Slovenčina' },
  { code: 'ro', name: 'Română' },
]

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'sr')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = translations[lang] || translations.sr

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, languages }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  return useContext(LanguageContext)
}
