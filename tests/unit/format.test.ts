import { describe, expect, it } from 'vitest'
import { formatMinutes } from '@/lib/format'

describe('formatMinutes', () => {
  it('keeps short durations in minutes', () => {
    expect(formatMinutes(2)).toBe('2 мин')
    expect(formatMinutes(59)).toBe('59 мин')
  })
  it('formats hours and rounds minutes to 5', () => {
    expect(formatMinutes(60)).toBe('1 цаг')
    expect(formatMinutes(172)).toBe('2 цаг 50 мин')
  })
  it('never prints 60 minutes', () => {
    expect(formatMinutes(119)).toBe('2 цаг')
    expect(formatMinutes(178)).toBe('3 цаг')
  })
})
