'use client'

import { useState } from 'react'

// Sends through the existing contact endpoint (/api/contact): the school details become the message body,
// so no new storage or schema is needed. Limits mirror that endpoint (name 2–50, message ≤ 5000).
const EMAIL = /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/i

const FIELDS = [
  { id: 'school', label: 'Сургуулийн нэр', required: true, placeholder: 'Жишээ нь: 1-р сургууль' },
  { id: 'place', label: 'Аймаг, сум эсвэл дүүрэг', required: true, placeholder: 'Жишээ нь: Хэнтий, Өндөрхаан' },
  { id: 'teacher', label: 'Таны нэр', required: true, autoComplete: 'name' },
  { id: 'email', label: 'Имэйл', required: true, type: 'email', autoComplete: 'email' },
  { id: 'phone', label: 'Утас (заавал биш)', type: 'tel', autoComplete: 'tel' },
  { id: 'students', label: 'Хэдэн сурагч хамрагдах вэ', inputMode: 'numeric' },
  { id: 'computers', label: 'Ангид хэдэн компьютер байдаг вэ', inputMode: 'numeric' },
] as const

const INTERNET = ['Тогтвортой', 'Удаан эсвэл тасалддаг', 'Байхгүй']
const COURSES = ['HTML, CSS', 'JavaScript', 'Python', 'C++', 'Мэдэхгүй байна, зөвлөгөө авмаар байна']

type Values = Record<(typeof FIELDS)[number]['id'], string>
const EMPTY: Values = { school: '', place: '', teacher: '', email: '', phone: '', students: '', computers: '' }

export function SchoolJoinForm() {
  const [values, setValues] = useState<Values>(EMPTY)
  const [internet, setInternet] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const set = (id: keyof Values, v: string) => setValues((s) => ({ ...s, [id]: v }))

  const validate = () => {
    const next: Record<string, string> = {}
    if (!values.school.trim()) next.school = 'Сургуулийн нэрээ бичнэ үү.'
    if (!values.place.trim()) next.place = 'Байршлаа бичнэ үү.'
    const t = values.teacher.trim().length
    if (t < 2 || t > 50) next.teacher = 'Нэрээ 2–50 тэмдэгтээр бичнэ үү.'
    if (!EMAIL.test(values.email.trim())) next.email = 'Имэйл хаягаа зөв бичнэ үү. Жишээ нь: name@gmail.com'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    const message = [
      'СУРГУУЛЬ ХӨТӨЛБӨРТ НЭГДЭХ ХҮСЭЛТ',
      `Сургууль: ${values.school.trim()}`,
      `Байршил: ${values.place.trim()}`,
      `Утас: ${values.phone.trim() || '-'}`,
      `Сурагчид: ${values.students.trim() || '-'}`,
      `Компьютер: ${values.computers.trim() || '-'}`,
      `Интернэт: ${internet || '-'}`,
      `Хичээл: ${picked.join(', ') || '-'}`,
      `Нэмэлт: ${note.trim() || '-'}`,
    ]
      .join('\n')
      .slice(0, 5000)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullname: values.teacher.trim(), email: values.email.trim(), message }),
      })
      const data: { success?: boolean } = await res.json()
      if (!data.success) throw new Error('not saved')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const field = 'mt-2 block w-full rounded-field border border-edge bg-surface px-4 py-3 text-[1rem] outline-none transition-colors focus:border-muted'

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-card border border-leaf bg-leaf-wash p-6">
        <h3 className="text-h3">Хүсэлт илгээгдлээ</h3>
        <p className="mt-2 text-muted">Баярлалаа. Ойрын өдрүүдэд таны имэйл рүү холбогдоно. Тэр хооронд хичээлүүдээ үзэж, татаж аваарай.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
      {FIELDS.map((f) => (
        <div key={f.id}>
          <label htmlFor={`join-${f.id}`} className="font-medium">
            {f.label}
          </label>
          <input
            id={`join-${f.id}`}
            name={f.id}
            type={'type' in f ? f.type : 'text'}
            autoComplete={'autoComplete' in f ? f.autoComplete : 'off'}
            inputMode={'inputMode' in f ? f.inputMode : undefined}
            placeholder={'placeholder' in f ? f.placeholder : undefined}
            value={values[f.id]}
            onChange={(e) => set(f.id, e.target.value)}
            aria-invalid={!!errors[f.id]}
            aria-describedby={errors[f.id] ? `join-${f.id}-error` : undefined}
            className={field}
          />
          {errors[f.id] && (
            <p id={`join-${f.id}-error`} className="mt-2 text-[0.92rem] text-coral-soft">
              {errors[f.id]}
            </p>
          )}
        </div>
      ))}

      <fieldset className="sm:col-span-2">
        <legend className="font-medium">Интернэт холболт</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTERNET.map((o) => (
            <label key={o} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-edge px-4 py-2 has-[:checked]:border-fg">
              <input type="radio" name="internet" value={o} checked={internet === o} onChange={() => setInternet(o)} className="accent-current" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="sm:col-span-2">
        <legend className="font-medium">Ямар хичээл заах вэ</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {COURSES.map((o) => (
            <label key={o} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-edge px-4 py-2 has-[:checked]:border-fg">
              <input
                type="checkbox"
                checked={picked.includes(o)}
                onChange={(e) => setPicked((p) => (e.target.checked ? [...p, o] : p.filter((x) => x !== o)))}
                className="accent-current"
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="join-note" className="font-medium">
          Нэмэлт мэдээлэл (заавал биш)
        </label>
        <textarea id="join-note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} className={`${field} resize-y`} />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-field border border-coral bg-coral-wash px-4 py-3 text-[0.95rem] sm:col-span-2">
          Хүсэлт илгээгдсэнгүй. Интернэт холболтоо шалгаад дахин оролдоно уу.
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="rounded-full bg-fg px-6 py-3.5 font-medium text-canvas transition-opacity disabled:opacity-60">
          {status === 'sending' ? 'Илгээж байна…' : 'Хүсэлт илгээх'}
        </button>
      </div>
    </form>
  )
}
