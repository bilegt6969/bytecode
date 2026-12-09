import type { Metadata } from 'next'
import type { Block, Inline } from '@/lib/curriculum'

/** Public origin of the site. Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bytecode-smoky.vercel.app').replace(/\/+$/, '')
export const SITE_NAME = 'Bytecode'
export const SITE_DESCRIPTION =
  'HTML, CSS, JavaScript, Python, C++ хичээлүүдийг монгол хэлээр, үнэ төлбөргүй. Програмчлалыг эхнээс нь алхам алхмаар сур.'

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/**
 * Metadata for one page: canonical URL plus Open Graph, which Next merges shallowly,
 * so every page repeats the site-wide Open Graph fields here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE_NAME, locale: 'mn_MN', title, description, url: path },
    twitter: { card: 'summary_large_image', title, description },
  }
}

function inlineText(runs: Inline[]): string {
  return runs.map((r) => ('text' in r ? r.text : ' ')).join('')
}

function blockText(b: Block): string {
  if (b.type === 'paragraph' || b.type === 'note') return inlineText(b.content)
  if (b.type === 'list') return b.items.map(inlineText).join(' ')
  return ''
}

/** A search-result description from a lesson's opening text, cut at a word boundary. */
export function excerpt(blocks: Block[], max = 155): string {
  const text = blocks
    .map(blockText)
    .filter(Boolean)
    .slice(0, 2)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}…`
}

/** Serialize JSON-LD for a <script> tag; escaping "<" keeps lesson text from closing the tag. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
