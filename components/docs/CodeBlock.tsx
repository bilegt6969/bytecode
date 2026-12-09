'use client'

import { useState } from 'react'

export function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }
  return (
    <figure className="on-night my-6 overflow-hidden rounded-field bg-night">
      <figcaption className="flex items-center justify-between border-b border-night-line px-4 py-2">
        <span className="font-mono text-[0.8rem] text-night-text">{language}</span>
        <button type="button" onClick={copy} className="rounded-full px-2.5 py-1 text-[0.8rem] text-night-text hover:bg-night-soft hover:text-paper">
          {copied ? 'Хуулагдлаа' : 'Хуулах'}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[0.9rem] leading-[1.7] text-paper">
        <code>{code}</code>
      </pre>
      <span role="status" className="sr-only">{copied ? 'Код хуулагдлаа' : ''}</span>
    </figure>
  )
}
