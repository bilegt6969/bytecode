import type { MetadataRoute } from 'next'
import { courses, lessonHref } from '@/lib/curriculum'
import { posts } from '@/lib/blog/posts'
import { absoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/courses'), changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/about-us'), changeFrequency: 'monthly', priority: 0.5 },
    { url: absoluteUrl('/schools'), changeFrequency: 'monthly', priority: 0.5 },
    { url: absoluteUrl('/impact'), changeFrequency: 'monthly', priority: 0.4 },
    { url: absoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.5 },
    { url: absoluteUrl('/contact-us'), changeFrequency: 'yearly', priority: 0.3 },
    { url: absoluteUrl('/teachers'), changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/en'), changeFrequency: 'monthly', priority: 0.4 },
  ]

  // Only courses with lessons: an empty "coming soon" page is not worth indexing.
  for (const course of courses.filter((c) => c.lessons.length)) {
    pages.push({ url: absoluteUrl(`/courses/${course.slug}`), changeFrequency: 'weekly', priority: 0.8 })
    for (const lesson of course.lessons) {
      pages.push({ url: absoluteUrl(lessonHref(lesson)), changeFrequency: 'monthly', priority: 0.7 })
    }
  }

  for (const post of posts) {
    pages.push({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: post.date, changeFrequency: 'yearly', priority: 0.4 })
  }
  return pages
}
