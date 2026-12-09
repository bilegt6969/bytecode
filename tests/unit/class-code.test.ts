import { describe, expect, it } from 'vitest'
import { decodeProgress, encodeProgress, findCodes } from '@/lib/class-code'
import { courses } from '@/lib/curriculum'

const data = courses
  .filter((c) => c.lessons.length)
  .map((c) => ({ slug: c.slug, lessons: c.lessons.map((l) => ({ id: `${c.slug}/${l.slug}` })) }))

describe('progress codes', () => {
  it('round-trips a Mongolian name and completed lessons', () => {
    const done = new Set([data[0].lessons[0].id, data[0].lessons[9].id, data[3].lessons[11].id])
    const code = encodeProgress('Болд Ө.', done, data)
    expect(code).toMatch(/^BC-[A-Za-z0-9_-]+$/)
    const back = decodeProgress(code, data)
    expect(back?.name).toBe('Болд Ө.')
    expect(new Set(back?.done)).toEqual(done)
  })

  it('keeps old codes readable when a course gains lessons at the end', () => {
    const code = encodeProgress('Сараа', new Set([data[1].lessons[2].id]), data)
    const grown = data.map((c, i) => (i === 1 ? { ...c, lessons: [...c.lessons, { id: 'css/new' }] } : c))
    expect(decodeProgress(code, grown)?.done).toEqual([data[1].lessons[2].id])
  })

  it('rejects text that is not a code', () => {
    expect(decodeProgress('hello', data)).toBeNull()
    expect(decodeProgress('BC-!!!', data)).toBeNull()
    expect(decodeProgress('BC-' + btoa('2|x|'), data)).toBeNull()
  })

  it('strips the separator from names so a name cannot break the code', () => {
    const back = decodeProgress(encodeProgress('a|b', new Set(), data), data)
    expect(back?.name).toBe('a b')
  })

  it('finds codes in pasted text', () => {
    const a = encodeProgress('A', new Set(), data)
    const b = encodeProgress('B', new Set(), data)
    expect(findCodes(`1. ${a}\nБат: ${b} `)).toEqual([a, b])
  })
})
