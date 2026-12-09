import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Caveat, JetBrains_Mono, Onest } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'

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
  metadataBase: new URL('https://bytecode-smoky.vercel.app'),
  title: {
    default: 'Bytecode — Програмчлалыг монгол хэлээр',
    template: '%s · Bytecode',
  },
  description: 'HTML, CSS, JavaScript-ийн хичээлүүдийг монгол хэлээр, үнэ төлбөргүй.',
}

export const viewport: Viewport = {
  themeColor: '#FBFAFF',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${onest.variable} ${caveat.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Үндсэн агуулга руу шилжих
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  )
}
