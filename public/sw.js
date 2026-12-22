// Omogućava da sajt (pre svega kalkulator prskanja) radi i bez interneta na njivi.
// Kod svake izmene ovog fajla povećati verziju, da se stari keš obriše.
const CACHE = 'alta-vista-v1'
const NAVIGATION_TIMEOUT_MS = 4000

// Uz index.html odmah keširamo i JS/CSS koje on učitava, da offline radi već posle prve posete.
async function precache() {
  const cache = await caches.open(CACHE)
  const response = await fetch('/index.html', { cache: 'no-cache' })
  const html = await response.clone().text()
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(match => match[1])
  await cache.put('/index.html', response)
  await cache.addAll(['/favicon.svg', ...assets])
}

self.addEventListener('install', event => {
  event.waitUntil(precache().then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

// Stranice: prvo mreža (da stigne nova verzija sajta), a ako je nema ili je spora, keširani index.html.
async function handleNavigation(request) {
  const cache = await caches.open(CACHE)
  const fromNetwork = fetch(request).then(response => {
    if (response.ok) cache.put('/index.html', response.clone())
    return response
  })
  const timeout = new Promise(resolve => setTimeout(resolve, NAVIGATION_TIMEOUT_MS))
  try {
    const response = await Promise.race([fromNetwork, timeout])
    if (response) return response
  } catch {
    // Nema mreže: pada na keš ispod.
  }
  return (await cache.match('/index.html')) || fromNetwork
}

// Ostali fajlovi sa sajta: iz keša ako postoje, inače sa mreže pa u keš.
async function handleAsset(request) {
  const cache = await caches.open(CACHE)
  const cached = await cache.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok && response.type === 'basic') cache.put(request, response.clone())
  return response
}

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(request.mode === 'navigate' ? handleNavigation(request) : handleAsset(request))
})
