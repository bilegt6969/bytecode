'use client'

import { useState } from 'react'

const LABELS: Record<string, string> = { cpp: 'C++', csharp: 'C#', javascript: 'JavaScript', python: 'Python', html: 'HTML', css: 'CSS' }

export function CodeBlock({ code, language, output }: { code: string; language: string; output?: string }) {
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
    <figure className="my-6 overflow-hidden rounded-field bg-surface">
      <figcaption className="flex items-center justify-between border-b border-hairline px-4 py-2">
        <span className="font-mono text-[0.8rem] text-muted">{LABELS[language] ?? language}</span>
        <button type="button" onClick={copy} className="rounded-full px-2.5 py-1 text-[0.8rem] text-muted hover:bg-raised hover:text-fg">
          {copied ? 'Хуулагдлаа' : 'Хуулах'}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[0.9rem] leading-[1.7] text-fg">
        <code>{code}</code>
      </pre>
      {output !== undefined && (
        <div className="border-t border-hairline">
          <p className="px-4 pt-2 font-mono text-[0.8rem] text-muted">Үр дүн</p>
          <pre className="overflow-x-auto px-4 pb-4 pt-1 font-mono text-[0.9rem] leading-[1.7] text-muted">
            <samp>{output}</samp>
          </pre>
        </div>
      )}
      <span role="status" className="sr-only">{copied ? 'Код хуулагдлаа' : ''}</span>
    </figure>
  )
}
