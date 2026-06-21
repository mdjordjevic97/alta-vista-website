import { useState, useRef } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertTriangle } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import { useTranslation } from '../i18n/LanguageContext'

const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MAX_PHONE_LENGTH = 20
const MAX_MESSAGE_LENGTH = 2000
const SUBMIT_COOLDOWN_MS = 10000

function sanitize(str) {
  return str.replace(/[<>"'&]/g, '')
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidPhone(phone) {
  if (!phone) return true
  return /^[+\d\s\-()]{0,20}$/.test(phone)
}

export default function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [honeypot, setHoneypot] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const lastSubmitRef = useRef(0)

  const contactInfo = [
    { icon: Phone, label: t.contact.phoneLabel, value: '066 571 9163' },
    { icon: Mail, label: t.contact.emailLabel, value: 'info@altavista.rs' },
    { icon: MapPin, label: t.contact.addressLabel, value: 'Vladimira Mitrovića 10, Beograd' },
    { icon: Clock, label: t.contact.workHoursLabel, value: t.contact.workHours },
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: sanitize(value) }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim() || formData.name.length > MAX_NAME_LENGTH) newErrors.name = t.contact.errorName
    if (!isValidEmail(formData.email) || formData.email.length > MAX_EMAIL_LENGTH) newErrors.email = t.contact.errorEmail
    if (!isValidPhone(formData.phone) || formData.phone.length > MAX_PHONE_LENGTH) newErrors.phone = t.contact.errorPhone
    if (!formData.message.trim() || formData.message.length > MAX_MESSAGE_LENGTH) newErrors.message = t.contact.errorMessage
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (honeypot) return
    const now = Date.now()
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN_MS) return
    lastSubmitRef.current = now
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return }
    setSubmitted(true)
  }

  return (
    <>
      <HeroSection title={t.contact.heroTitle} subtitle={t.contact.heroSubtitle} />
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-primary-50 border border-primary-200 rounded-2xl p-10 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} className="text-primary-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{t.contact.successTitle}</h2>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">{t.contact.successMessage}</p>
                  <button type="button" onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', service: '', message: '' }) }} className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors border border-primary-200 px-5 py-2.5 rounded-lg hover:bg-primary-50">
                    {t.contact.newMessage}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <span className="inline-block text-primary-600 font-semibold text-sm tracking-wide uppercase mb-2">{t.contact.formLabel}</span>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{t.contact.formTitle}</h2>
                    <p className="text-gray-500 mb-8">{t.contact.formSubtitle}</p>
                  </div>
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.nameLabel}</label>
                      <input type="text" id="name" name="name" required maxLength={MAX_NAME_LENGTH} value={formData.name} onChange={handleChange} className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 focus:bg-white ${errors.name ? 'border-red-400' : 'border-gray-200'}`} placeholder={t.contact.namePlaceholder} />
                      {errors.name && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertTriangle size={14} /> {errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.emailFieldLabel}</label>
                      <input type="email" id="email" name="email" required maxLength={MAX_EMAIL_LENGTH} value={formData.email} onChange={handleChange} className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 focus:bg-white ${errors.email ? 'border-red-400' : 'border-gray-200'}`} placeholder={t.contact.emailPlaceholder} />
                      {errors.email && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertTriangle size={14} /> {errors.email}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.phoneFieldLabel} <span className="text-gray-400">{t.contact.phoneOptional}</span></label>
                      <input type="tel" id="phone" name="phone" maxLength={MAX_PHONE_LENGTH} value={formData.phone} onChange={handleChange} className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 focus:bg-white ${errors.phone ? 'border-red-400' : 'border-gray-200'}`} placeholder={t.contact.phonePlaceholder} />
                      {errors.phone && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertTriangle size={14} /> {errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.serviceLabel}</label>
                      <select id="service" name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-gray-50 focus:bg-white">
                        <option value="">{t.contact.serviceDefault}</option>
                        {t.contact.serviceOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">{t.contact.messageLabel} <span className="text-gray-400">({formData.message.length}/{MAX_MESSAGE_LENGTH})</span></label>
                    <textarea id="message" name="message" required rows={5} maxLength={MAX_MESSAGE_LENGTH} value={formData.message} onChange={handleChange} className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-y bg-gray-50 focus:bg-white ${errors.message ? 'border-red-400' : 'border-gray-200'}`} placeholder={t.contact.messagePlaceholder} />
                    {errors.message && <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><AlertTriangle size={14} /> {errors.message}</p>}
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 bg-primary-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                    <Send size={18} />
                    {t.contact.submitButton}
                  </button>
                </form>
              )}
            </div>
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">{t.contact.contactInfo}</h2>
                <ul className="space-y-5">
                  {contactInfo.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0"><Icon size={18} /></div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</p>
                        <p className="font-medium text-gray-900">{value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
