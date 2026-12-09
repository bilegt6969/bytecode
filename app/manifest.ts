import type { MetadataRoute } from 'next'
import { SITE_DESCRIPTION } from '@/lib/seo'

// Lets phones and computers install Bytecode as an app; with public/sw.js downloaded lessons open offline.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Bytecode — Програмчлалыг монгол хэлээр',
    short_name: 'Bytecode',
    description: SITE_DESCRIPTION,
    lang: 'mn',
    start_url: '/courses',
    scope: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
