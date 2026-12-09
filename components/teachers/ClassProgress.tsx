'use client'

import { useEffect, useState } from 'react'
import { decodeProgress, findCodes, type ClassEntry } from '@/lib/class-code'

type Course = { slug: string; name: string; lessons: { id: string }[] }

// The class list lives only in this browser, as the raw codes (decoded on load, so lesson changes apply).
const KEY = 'bytecode:class:v1'

function load(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY)
    const list: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

function save(codes: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(codes))
  } catch {}
}

const key = (name: string) => name.trim().toLocaleLowerCase('mn')

export function ClassProgress({ courses }: { courses: Course[] }) {
  const [codes, setCodes] = useState<string[] | null>(null)
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')

  // Read after mount: the server render has no localStorage.
  useEffect(() => {
    const sync = () => setCodes(load())
    sync()
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  if (codes === null) return <p className="text-muted">Ачаалж байна…</p>

  const entries = codes
    .map((code) => ({ code, entry: decodeProgress(code, courses) }))
    .filter((x): x is { code: string; entry: ClassEntry } => x.entry !== null)
    .sort((a, b) => a.entry.name.localeCompare(b.entry.name, 'mn'))

  const update = (next: string[]) => {
    setCodes(next)
    save(next)
  }

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    const found = findCodes(text)
    let added = 0
    let bad = 0
    const byName = new Map(codes.map((c) => [key(decodeProgress(c, courses)?.name ?? c), c]))
    for (const code of found) {
      const entry = decodeProgress(code, courses)
      if (!entry) {
        bad++
        continue
      }
      byName.set(key(entry.name), code)
      added++
    }
    update([...byName.values()])
    setText('')
    setMessage(
      found.length === 0
        ? 'Код олдсонгүй. Код “BC-” гэж эхэлнэ.'
        : `${added} сурагчийн ахиц нэмэгдлээ.${bad ? ` ${bad} код буруу байсан.` : ''}`,
    )
  }

  const remove = (code: string) => update(codes.filter((c) => c !== code))

  const csv = () => {
    const head = ['Нэр', ...courses.map((c) => `${c.name} (${c.lessons.length})`), 'Нийт']
    const rows = entries.map(({ entry }) => {
      const done = new Set(entry.done)
      const counts = courses.map((c) => c.lessons.filter((l) => done.has(l.id)).length)
      return [entry.name, ...counts, counts.reduce((a, b) => a + b, 0)]
    })
    const quote = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
    const body = [head, ...rows].map((r) => r.map(quote).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob(['﻿' + body], { type: 'text/csv;charset=utf-8' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'angiin-ahits.csv' })
    a.click()
    URL.revokeObjectURL(url)
  }

  const field = 'mt-2 block w-full rounded-field border border-edge bg-surface px-4 py-3 font-mono text-[0.85rem] outline-none focus:border-muted'

  return (
    <div>
      <form onSubmit={add} className="max-w-2xl">
        <label htmlFor="codes" className="font-medium">
          Сурагчдын код
        </label>
        <textarea
          id="codes"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="BC-..."
          className={`${field} resize-y`}
        />
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="submit" className="rounded-full bg-fg px-6 py-3 font-medium text-canvas">
            Нэмэх
          </button>
          <p aria-live="polite" className="text-small text-muted">
            {message}
          </p>
        </div>
      </form>

      {entries.length > 0 && (
        <section aria-labelledby="class-table" className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="class-table" className="text-h2">
              {entries.length} сурагч
            </h2>
            <div className="flex gap-4 text-small">
              <button type="button" onClick={csv} className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
                Excel-д татах (CSV)
              </button>
              <button
                type="button"
                onClick={() => window.confirm('Ангийн жагсаалтыг бүхэлд нь устгах уу?') && update([])}
                className="text-faint underline underline-offset-4 hover:text-muted"
              >
                Жагсаалт цэвэрлэх
              </button>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto rounded-panel border border-edge">
            <table className="w-full min-w-[36rem] text-left text-small">
              <thead className="bg-surface text-faint">
                <tr>
                  <th scope="col" className="px-4 py-3 font-normal">
                    Сурагч
                  </th>
                  {courses.map((c) => (
                    <th key={c.slug} scope="col" className="px-4 py-3 text-right font-normal">
                      {c.name}
                    </th>
                  ))}
                  <th scope="col" className="px-4 py-3">
                    <span className="sr-only">Үйлдэл</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map(({ code, entry }) => {
                  const done = new Set(entry.done)
                  return (
                    <tr key={code} className="border-t border-hairline">
                      <th scope="row" className="px-4 py-3 font-medium text-fg">
                        {entry.name}
                      </th>
                      {courses.map((c) => {
                        const n = c.lessons.filter((l) => done.has(l.id)).length
                        return (
                          <td key={c.slug} className={`px-4 py-3 text-right font-mono ${n ? 'text-fg' : 'text-faint'}`}>
                            {n}/{c.lessons.length}
                          </td>
                        )
                      })}
                      <td className="px-4 py-3 text-right">
                        <button type="button" onClick={() => remove(code)} className="text-faint hover:text-muted" aria-label={`${entry.name}-г хасах`}>
                          Хасах
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}
