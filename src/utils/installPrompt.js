// Chrome/Samsung na Androidu šalju beforeinstallprompt odmah pri učitavanju, često pre nego što se
// kalkulator prikaže, pa ga hvatamo ovde (uvozi se u main.jsx) i čuvamo za dugme.
let deferredPrompt = null
const listeners = new Set()
const notify = () => listeners.forEach(listener => listener())

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault()
  deferredPrompt = event
  notify()
})

window.addEventListener('appinstalled', () => {
  deferredPrompt = null
  notify()
})

export const getInstallPrompt = () => deferredPrompt

export function subscribeInstallPrompt(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export async function showInstallPrompt() {
  const prompt = deferredPrompt
  if (!prompt) return
  deferredPrompt = null
  notify()
  await prompt.prompt()
}

export const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true

export const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
