'use client'

// Browser side of offline support. public/sw.js serves what is stored here; the cache names must match.
export const PAGES = 'bytecode-pages-v1'
export const ASSETS = 'bytecode-assets-v1'

export function offlineSupported() {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'caches' in window && window.isSecureContext
}

export async function registerServiceWorker() {
  if (!offlineSupported()) return undefined
  return navigator.serviceWorker.register('/sw.js', { scope: '/' })
}

function pageKey(path: string) {
  return new URL(path, location.origin).href.split(/[?#]/)[0]
}

// Files a page needs to render: scripts, styles and fonts under /_next/static (including chunks named only
// inside the inline RSC data, which have no leading slash) and same-origin images.
const STATIC = /(?:\/_next\/)?static\/(?:chunks|css|media)\/[^"'\s\\)<>]+/g
const IMAGE = /(?:src|href)="(\/(?!_next\/static)[^"]+\.(?:png|jpe?g|webp|gif|svg))"/g

function assetsIn(text: string): string[] {
  const found = new Set<string>()
  for (const m of text.matchAll(STATIC)) {
    const p = m[0].startsWith('/_next/') ? m[0] : `/_next/${m[0]}`
    found.add(p.replace(/&amp;/g, '&'))
  }
  for (const m of text.matchAll(IMAGE)) found.add(m[1])
  // Next.js stylesheets point at fonts relatively: url(../media/x.woff2).
  for (const m of text.matchAll(/\.\.\/media\/([^"'\s)]+)/g)) found.add(`/_next/static/media/${m[1]}`)
  return [...found]
}

async function storeAssets(paths: string[], cache: Cache, seen: Set<string>) {
  const fresh = paths.filter((p) => !seen.has(p))
  fresh.forEach((p) => seen.add(p))
  const css: string[] = []
  await Promise.all(
    fresh.map(async (p) => {
      if (await cache.match(p)) return
      try {
        const res = await fetch(p)
        if (!res.ok) return
        if (p.endsWith('.css')) css.push(await res.clone().text())
        await cache.put(p, res)
      } catch {
        // A missing file should not stop the rest of the download.
      }
    }),
  )
  // Fonts are named only inside the stylesheets.
  const nested = css.flatMap(assetsIn)
  if (nested.length) await storeAssets(nested, cache, seen)
}

/** Stores pages and everything they load. Calls onProgress after each page; throws if a page fails. */
export async function downloadPages(paths: string[], onProgress: (done: number) => void) {
  await registerServiceWorker()
  const pages = await caches.open(PAGES)
  const assets = await caches.open(ASSETS)
  const seen = new Set<string>()
  let done = 0
  const queue = [...paths]
  const worker = async () => {
    for (let path = queue.shift(); path; path = queue.shift()) {
      const res = await fetch(path, { credentials: 'same-origin' })
      if (!res.ok) throw new Error(`${path}: ${res.status}`)
      const html = await res.clone().text()
      await pages.put(pageKey(path), res)
      await storeAssets(assetsIn(html), assets, seen)
      onProgress(++done)
    }
  }
  await Promise.all([worker(), worker(), worker()])
}

export async function countStored(paths: string[]) {
  if (!offlineSupported()) return 0
  const pages = await caches.open(PAGES)
  const hits = await Promise.all(paths.map((p) => pages.match(pageKey(p))))
  return hits.filter(Boolean).length
}

export async function removePages(paths: string[]) {
  const pages = await caches.open(PAGES)
  await Promise.all(paths.map((p) => pages.delete(pageKey(p))))
}
