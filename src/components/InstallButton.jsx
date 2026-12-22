import { useState, useSyncExternalStore } from 'react'
import { ChevronDown, EllipsisVertical, Share, Smartphone } from 'lucide-react'
import {
  getInstallPrompt,
  isIos,
  isStandalone,
  showInstallPrompt,
  subscribeInstallPrompt,
} from '../utils/installPrompt'

function AndroidSteps() {
  return (
    <div>
      <p className="font-semibold text-gray-900">Android (Chrome)</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5">
        <li>
          Dodirnite <EllipsisVertical size={16} className="-mt-1 inline" aria-label="meni" /> <strong>meni</strong> gore desno.
        </li>
        <li>Izaberite <strong>Dodaj na početni ekran</strong> ili <strong>Instaliraj aplikaciju</strong>.</li>
        <li>Potvrdite sa <strong>Dodaj</strong> ili <strong>Instaliraj</strong>.</li>
      </ol>
    </div>
  )
}

function IosSteps() {
  return (
    <div>
      <p className="font-semibold text-gray-900">iPhone (Safari i Chrome)</p>
      <ol className="mt-1 list-decimal space-y-1 pl-5">
        <li>
          Dodirnite <Share size={16} className="-mt-1 inline" aria-label="Podeli" /> <strong>Podeli</strong>: u Safariju je
          dole na ekranu, a u Chromu gore desno, pored adrese.
        </li>
        <li>Skrolujte dole i izaberite <strong>Dodaj na početni ekran</strong>.</li>
        <li>Dodirnite <strong>Dodaj</strong>.</li>
      </ol>
    </div>
  )
}

// Android (Chrome, Samsung) dozvoljava direktnu instalaciju dugmetom; iPhone ne, pa za njega postoji uputstvo.
export default function InstallButton() {
  const installPrompt = useSyncExternalStore(subscribeInstallPrompt, getInstallPrompt)
  const [showHelp, setShowHelp] = useState(false)

  // Već otvoreno sa početnog ekrana: nema šta da se dodaje.
  if (isStandalone()) return null
  const ios = isIos()

  return (
    <div className="space-y-3">
      {installPrompt && (
        <button
          type="button"
          onClick={showInstallPrompt}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary-700 font-semibold text-white transition-colors hover:bg-primary-800 sm:w-auto sm:px-5"
        >
          <Smartphone size={20} />
          Dodaj na početni ekran
        </button>
      )}
      <div>
        <button
          type="button"
          onClick={() => setShowHelp(open => !open)}
          aria-expanded={showHelp}
          className="inline-flex min-h-10 items-center gap-1.5 text-left font-medium text-primary-700 underline-offset-4 hover:underline"
        >
          <Smartphone size={18} className="shrink-0" />
          Kako da sačuvam kalkulator kao ikonicu na telefonu?
          <ChevronDown size={18} className={`shrink-0 transition-transform ${showHelp ? 'rotate-180' : ''}`} />
        </button>
        {showHelp && (
          <div className="mt-2 space-y-4 rounded-xl border border-primary-200 bg-white p-4 text-sm text-gray-700">
            {ios ? <><IosSteps /><AndroidSteps /></> : <><AndroidSteps /><IosSteps /></>}
            <p className="text-gray-600">
              Na ekranu dobijate ikonicu „Kalkulator“ sa logoom Alta Vista. Otvara se direktno na kalkulator i radi i bez interneta.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
