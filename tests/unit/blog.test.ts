import { describe, expect, it } from 'vitest'
import { posts } from '@/lib/blog/posts'

describe('blog posts', () => {
  it('have unique, URL-safe slugs and valid dates', () => {
    const slugs = posts.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const p of posts) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/)
      expect(Number.isNaN(Date.parse(p.date))).toBe(false)
      expect(p.title.trim()).not.toBe('')
      expect(p.summary.trim()).not.toBe('')
    }
  })
})
