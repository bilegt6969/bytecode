import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    // /progress is a personal page kept in the visitor's browser; /api has nothing to index.
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/progress', '/offline'] },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
