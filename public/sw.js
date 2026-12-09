// Bytecode offline support. Plain service worker, no build step.
//
// - Pages: network first (with a short timeout for slow connections), cached copy when offline.
//   Every page a learner opens is kept, and the "download" button stores a whole course at once
//   (components/offline/offline.ts writes into the same caches).
// - /_next/static and images: cache first. Their URLs carry content hashes or never change.
// - RSC requests (client-side navigation data) go to the network only. When they fail offline,
//   Next.js falls back to a full page load, which this worker answers from the page cache.

const PAGES = 'bytecode-pages-v1'
const ASSETS = 'bytecode-assets-v1'
const OFFLINE_URL = '/offline'
const NETWORK_TIMEOUT_MS = 4000

// Same file patterns as components/offline/offline.ts: everything the offline page needs to render.
function assetsIn(text) {
  const found = new Set()
  for (const m of text.matchAll(/(?:\/_next\/)?static\/(?:chunks|css|media)\/[^"'\s\\)<>]+/g)) {
    found.add(m[0].startsWith('/_next/') ? m[0] : `/_next/${m[0]}`)
  }
  for (const m of text.matchAll(/\.\.\/media\/([^"'\s)]+)/g)) found.add(`/_next/static/media/${m[1]}`)
  return [...found]
}

async function storeOfflinePage() {
  const response = await fetch(OFFLINE_URL)
  if (!response.ok) throw new Error('offline page unavailable')
  const html = await response.clone().text()
  await (await caches.open(PAGES)).put(new URL(OFFLINE_URL, self.location.origin).href, response)
  const assets = await caches.open(ASSETS)
  const files = assetsIn(html)
  const css = []
  await Promise.all(
    files.map(async (path) => {
      const r = await fetch(path).catch(() => null)
      if (!r || !r.ok) return
      if (path.endsWith('.css')) css.push(await r.clone().text())
      await assets.put(path, r)
    }),
  )
  await Promise.all(css.flatMap(assetsIn).map((path) => assets.add(path).catch(() => {})))
}

self.addEventListener('install', (event) => {
  event.waitUntil(storeOfflinePage().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  const keep = new Set([PAGES, ASSETS])
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bytecode-') && !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

function isRsc(request, url) {
  return request.headers.get('RSC') === '1' || url.searchParams.has('_rsc')
}

function isAsset(url) {
  return (
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/_next/image') ||
    /\.(?:png|jpe?g|webp|gif|svg|ico|woff2?)$/.test(url.pathname)
  )
}

// Pages are stored without query strings so /courses/html?x=1 and /courses/html share one copy.
function pageKey(url) {
  return url.origin + url.pathname
}

async function networkFirstPage(request, url) {
  const cache = await caches.open(PAGES)
  const cached = await cache.match(pageKey(url))
  const network = fetch(request).then((response) => {
    if (response.ok && response.type === 'basic') cache.put(pageKey(url), response.clone())
    return response
  })
  if (!cached) {
    try {
      return await network
    } catch {
      // Redirect rather than answer with the offline page's HTML under another URL: the router would
      // otherwise try to hydrate the wrong route.
      return (await cache.match(new URL(OFFLINE_URL, self.location.origin).href)) ? Response.redirect(OFFLINE_URL, 302) : Response.error()
    }
  }
  // A cached copy exists: do not keep a learner waiting on a bad connection.
  const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), NETWORK_TIMEOUT_MS))
  return Promise.race([network.then((response) => (response.ok ? response : cached)).catch(() => cached), timeout])
}

async function cacheFirstAsset(request) {
  const cache = await caches.open(ASSETS)
  const cached = await cache.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) cache.put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/api/') || isRsc(request, url)) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstPage(request, url))
  } else if (isAsset(url)) {
    event.respondWith(cacheFirstAsset(request))
  }
})
