'use client'

import { useEffect, useState } from 'react'
import { encodeProgress, NAME_MAX, type CodeCourse } from '@/lib/class-code'

const NAME_KEY = 'bytecode:name:v1'

/** Lets a student hand their progress to a teacher as a code, without an account. */
export function TeacherCode({ courses, done }: { courses: CodeCourse[]; done: Set<string> }) {
  const [name, setName] = useState('')
  const [copied, setCopied] = useState(false)

  // Remembered name, read after mount (the server render has no localStorage).
  useEffect(() => {
    const restore = () => {
      try {
        setName(window.localStorage.getItem(NAME_KEY) ?? '')
      } catch {}
    }
    restore()
  }, [])

  const changeName = (value: string) => {
    setName(value)
    setCopied(false)
    try {
      window.localStorage.setItem(NAME_KEY, value)
    } catch {}
  }

  const code = name.trim() ? encodeProgress(name, done, courses) : ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section aria-labelledby="teacher-code" className="mt-16 max-w-2xl rounded-card border border-hairline bg-surface p-6">
      <h2 id="teacher-code" className="text-h3">Багшдаа ахицаа илгээх</h2>
      <p className="mt-2 text-small text-muted">
        Нэрээ бичээд гарсан кодыг багшдаа илгээгээрэй (мессеж, имэйл, Teams). Код зөвхөн таны нэр, дуусгасан хичээлийг агуулна.
      </p>
      <label htmlFor="student-name" className="mt-5 block font-medium">
        Нэр, анги
      </label>
      <input
        id="student-name"
        value={name}
        maxLength={NAME_MAX}
        onChange={(e) => changeName(e.target.value)}
        placeholder="Жишээ нь: Болд, 9б"
        className="mt-2 block w-full rounded-field border border-edge bg-canvas px-4 py-3 outline-none focus:border-muted"
      />
      {code && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <code className="min-w-0 flex-1 break-all rounded-field border border-hairline bg-canvas px-3 py-2 font-mono text-[0.8rem]">{code}</code>
          <button type="button" onClick={copy} className="rounded-full border border-edge px-4 py-2 font-medium hover:border-faint">
            {copied ? 'Хуулагдлаа' : 'Хуулах'}
          </button>
        </div>
      )}
    </section>
  )
}
