'use client'

import { useState } from 'react'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

const EMAIL = /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/i

export function ContactForm() {
  const [fullname, setFullname] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  // Mirrors the server-side schema in app/models/contact.js.
  const validate = () => {
    const next: Record<string, string> = {}
    if (fullname.trim().length < 2 || fullname.trim().length > 50) next.fullname = 'Нэрээ 2–50 тэмдэгтээр бичнэ үү.'
    if (!EMAIL.test(email.trim())) next.email = 'Имэйл хаягаа зөв бичнэ үү. Жишээ нь: name@gmail.com'
    if (!message.trim()) next.message = 'Зурвасаа бичнэ үү.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullname: fullname.trim(), email: email.trim(), message: message.trim() }),
      })
      const data: { success?: boolean } = await res.json()
      if (!data.success) throw new Error('not saved')
      setStatus({ kind: 'sent' })
      setFullname('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus({ kind: 'error', message: 'Зурвас илгээгдсэнгүй. Интернэт холболтоо шалгаад дахин оролдоно уу.' })
    }
  }

  const field = 'mt-2 block w-full rounded-field border border-line bg-white px-4 py-3 text-[1rem] outline-none transition-colors focus:border-ink'

  if (status.kind === 'sent') {
    return (
      <div role="status" className="rounded-card border border-leaf bg-leaf-tint p-6">
        <h2 className="text-h3">Зурвас илгээгдлээ</h2>
        <p className="mt-2 text-graphite">Баярлалаа. Бид таны имэйл рүү хариу бичнэ.</p>
        <button type="button" onClick={() => setStatus({ kind: 'idle' })} className="mt-5 rounded-full border border-ink px-5 py-2.5 font-medium">
          Өөр зурвас бичих
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div>
        <label htmlFor="fullname" className="font-medium">Нэр</label>
        <input id="fullname" name="fullname" autoComplete="name" value={fullname} onChange={(e) => setFullname(e.target.value)}
          aria-invalid={!!errors.fullname} aria-describedby={errors.fullname ? 'fullname-error' : undefined} className={field} />
        {errors.fullname && <p id="fullname-error" className="mt-2 text-[0.92rem] text-coral-deep">{errors.fullname}</p>}
      </div>
      <div>
        <label htmlFor="email" className="font-medium">Имэйл</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={field} />
        {errors.email && <p id="email-error" className="mt-2 text-[0.92rem] text-coral-deep">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="message" className="font-medium">Зурвас</label>
        <textarea id="message" name="message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={`${field} resize-y`} />
        {errors.message && <p id="message-error" className="mt-2 text-[0.92rem] text-coral-deep">{errors.message}</p>}
      </div>
      {status.kind === 'error' && (
        <p role="alert" className="rounded-field border border-coral bg-coral-tint px-4 py-3 text-[0.95rem]">{status.message}</p>
      )}
      <button type="submit" disabled={status.kind === 'sending'}
        className="rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-opacity disabled:opacity-60">
        {status.kind === 'sending' ? 'Илгээж байна…' : 'Зурвас илгээх'}
      </button>
    </form>
  )
}
