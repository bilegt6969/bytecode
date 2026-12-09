import { describe, expect, it } from 'vitest'
import htmlLessons from '@/content/curriculum/html.lessons.json'
import cssLessons from '@/content/curriculum/css.lessons.json'
import javascriptLessons from '@/content/curriculum/javascript.lessons.json'
import pythonLessons from '@/content/curriculum/python.lessons.json'
import cppLessons from '@/content/curriculum/cpp.lessons.json'
import { lessonSchema } from '@/lib/curriculum/schema'
import {
  allLessons,
  courses,
  getLesson,
  headingIds,
  isExampleLabel,
  lessonHref,
  slugifyHeading,
  stats,
} from '@/lib/curriculum'

const sources = { html: htmlLessons, css: cssLessons, javascript: javascriptLessons, python: pythonLessons, cpp: cppLessons }

describe('content files', () => {
  for (const [name, lessons] of Object.entries(sources)) {
    it(`${name} lessons match the schema`, () => {
      for (const lesson of lessons) expect(() => lessonSchema.parse(lesson)).not.toThrow()
    })
  }

  it('has 84 lessons with unique slugs per course', () => {
    expect(allLessons).toHaveLength(84)
    for (const c of courses) {
      const slugs = c.lessons.map((l) => l.slug)
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  it('only embeds https sources', () => {
    for (const l of allLessons)
      for (const b of l.blocks) if (b.type === 'embed') expect(b.src.startsWith('https://')).toBe(true)
  })
})

describe('legacy URLs', () => {
  it('every converted lesson keeps the /cources path it had before', () => {
    const converted = allLessons.filter((l) => ['html', 'css', 'javascript'].includes(l.course))
    for (const l of converted) expect(l.legacyPath).toBe(`/cources/${l.course}/${l.slug}`)
  })

  it('new courses have no legacy path', () => {
    for (const l of allLessons.filter((x) => ['python', 'cpp'].includes(x.course))) expect(l.legacyPath).toBeUndefined()
  })
})

describe('navigation', () => {
  it('numbers lessons from 1 in order', () => {
    for (const c of courses) c.lessons.forEach((l, i) => expect(l.number).toBe(i + 1))
  })

  it('continues from the last HTML lesson into CSS', () => {
    const html = courses.find((c) => c.slug === 'html')!
    const last = html.lessons.at(-1)!
    const found = getLesson('html', last.slug)!
    expect(found.next?.course).toBe('css')
    expect(found.next?.number).toBe(1)
  })

  it('has no previous lesson at the start and nothing after the last JS lesson', () => {
    expect(getLesson('html', 'html-introduction')?.previous).toBeUndefined()
    const js = courses.find((c) => c.slug === 'javascript')!
    expect(getLesson('javascript', js.lessons.at(-1)!.slug)?.next).toBeUndefined()
  })

  it('returns undefined for unknown courses and lessons', () => {
    expect(getLesson('ruby', 'x')).toBeUndefined()
    expect(getLesson('css', 'does-not-exist')).toBeUndefined()
  })

  it('builds lesson links', () => {
    expect(lessonHref({ course: 'css', slug: 'css-syntax' })).toBe('/courses/css/css-syntax')
  })

  it('reports counts derived from content, not hard-coded', () => {
    expect(stats.lessons).toBe(allLessons.length)
    expect(stats.availableCourses).toBe(5)
  })
})

describe('headings', () => {
  it('recognises example labels', () => {
    expect(isExampleLabel('Жишээ')).toBe(true)
    expect(isExampleLabel('жишээ нь:')).toBe(true)
    expect(isExampleLabel('CSS Өнгө')).toBe(false)
  })

  it('slugifies Mongolian headings, keeping Ө and Ү', () => {
    const slug = slugifyHeading('Өнгө ба Үсэг')
    expect(slug).toMatch(/өнгө/)
    expect(slug).toMatch(/үсэг/)
    expect(slug).not.toMatch(/\s/)
  })

  it('gives repeated headings unique ids', () => {
    const ids = headingIds([
      { type: 'heading', text: 'Сонгогч' },
      { type: 'heading', text: 'Сонгогч' },
    ])
    expect(ids.size).toBe(2)
    expect(new Set(ids.values()).size).toBe(2)
  })
})
