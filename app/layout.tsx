import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Caveat, JetBrains_Mono, Onest } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { ServiceWorker } from '@/components/offline/ServiceWorker'
import { jsonLd, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo'

// Mongolian needs Ө ө Ү ү (U+04E8–04E9, U+04AE–04AF), which live in the cyrillic-ext subset.
// next/font requires literal options, so the subset list is repeated.
const onest = Onest({ subsets: ['latin', 'cyrillic', 'cyrillic-ext'], variable: '--font-onest', display: 'swap' })
const caveat = Caveat({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  variable: '--font-caveat',
  display: 'swap',
  weight: ['500', '600'],
})
const mono = JetBrains_Mono({ subsets: ['latin', 'cyrillic', 'cyrillic-ext'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Bytecode — Програмчлалыг монгол хэлээр',
    template: '%s · Bytecode',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'програмчлал',
    'програмчлал сурах',
    'код бичиж сурах',
    'монгол хэлээр',
    'үнэгүй хичээл',
    'HTML',
    'CSS',
    'JavaScript',
    'Python',
    'C++',
    'програмчлалын олимпиад',
    'вэб хөгжүүлэлт',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'mn_MN',
    title: 'Bytecode — Програмчлалыг монгол хэлээр',
    description: SITE_DESCRIPTION,
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
  appleWebApp: { capable: true, title: SITE_NAME, statusBarStyle: 'black' },
}

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'mn',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${onest.variable} ${caveat.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteJsonLd) }} />
        <a href="#main" className="skip-link">
          Үндсэн агуулга руу шилжих
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
        <ServiceWorker />
      </body>
    </html>
  )
}
