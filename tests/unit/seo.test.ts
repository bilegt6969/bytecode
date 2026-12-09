import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'
import robots from '@/app/robots'
import { allLessons, courses, lessonHref } from '@/lib/curriculum'
import { absoluteUrl, excerpt, jsonLd } from '@/lib/seo'

describe('sitemap', () => {
  const urls = sitemap().map((e) => e.url)

  it('lists every lesson once, as an absolute URL', () => {
    for (const l of allLessons) expect(urls).toContain(absoluteUrl(lessonHref(l)))
    expect(new Set(urls).size).toBe(urls.length)
    for (const u of urls) expect(u.startsWith('https://')).toBe(true)
  })

  it('leaves out courses that have no lessons yet', () => {
    for (const c of courses.filter((x) => !x.lessons.length)) expect(urls).not.toContain(absoluteUrl(`/courses/${c.slug}`))
  })

  it('is referenced from robots.txt, which keeps /progress out', () => {
    const r = robots()
    expect(r.sitemap).toBe(absoluteUrl('/sitemap.xml'))
    expect(JSON.stringify(r.rules)).toContain('/progress')
  })
})

describe('excerpt', () => {
  it('gives every lesson a non-empty description of at most 156 characters', () => {
    for (const l of allLessons) {
      const d = excerpt(l.blocks)
      expect(d.length).toBeGreaterThan(0)
      expect(d.length).toBeLessThanOrEqual(156)
    }
  })

  it('cuts at a word boundary and marks the cut', () => {
    const long = 'үг '.repeat(100)
    const d = excerpt([{ type: 'paragraph', content: [{ type: 'text', text: long }] }], 20)
    expect(d.endsWith('…')).toBe(true)
    expect(d).not.toMatch(/ …$/)
  })
})

describe('jsonLd', () => {
  it('cannot close its script tag', () => {
    expect(jsonLd({ name: '</script><script>alert(1)</script>' })).not.toContain('</script>')
  })
})
