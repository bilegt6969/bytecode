import { describe, expect, it } from 'vitest'
import { CLASSROOM, METRIC_DEFINITIONS, PARTNER_SCHOOLS, REACH } from '@/lib/site/facts'

// Every public figure must come from lib/site/facts.ts, so pages can never disagree.
describe('site facts', () => {
  it('headline metrics use the shared figures', () => {
    const values = METRIC_DEFINITIONS.map((m) => m.value)
    expect(values).toEqual([REACH.users, REACH.chapters, CLASSROOM.weeklyStudents, String(PARTNER_SCHOOLS.length)])
  })

  it('every metric is defined and sourced in both languages', () => {
    for (const m of METRIC_DEFINITIONS) {
      for (const field of [m.labelMn, m.labelEn, m.defMn, m.defEn, m.sourceMn, m.sourceEn]) {
        expect(field.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it('course count matches the language list', () => {
    expect(REACH.languages).toHaveLength(REACH.courses)
  })
})
