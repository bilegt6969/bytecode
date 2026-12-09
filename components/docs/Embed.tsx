'use client'

import { useState } from 'react'

/**
 * Click-to-load facade for third-party examples. Each CodeSandbox embed loads a full IDE,
 * so nothing is fetched until the student asks for it (low-bandwidth friendly).
 */
export function Embed({ src, provider, index }: { src: string; provider: string; index: number }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <figure className="my-6 overflow-hidden rounded-card border border-line bg-white">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-[0.9rem]">
        <span className="font-medium">Жишээ {index}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="font-mono text-[0.8rem] text-graphite underline-offset-4 hover:text-ink hover:underline">
          {provider} дээр нээх
          <span className="sr-only"> (шинэ цонхонд)</span>
        </a>
      </figcaption>
      {loaded ? (
        <iframe
          src={src}
          title={`Жишээ ${index}`}
          loading="lazy"
          className="block h-[500px] w-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
          allow="clipboard-write"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 bg-[radial-gradient(#E6E2F0_1px,transparent_1px)] px-6 py-12 text-center [background-size:16px_16px]">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-full bg-ink px-5 py-2.5 text-[0.95rem] font-medium text-paper transition-transform active:scale-[0.98]"
          >
            Жишээг ажиллуулах
          </button>
          <p className="max-w-xs text-[0.85rem] text-graphite">Код болон үр дүн энд нээгдэнэ. Дарах хүртэл интернэтийн урсгал зарцуулахгүй.</p>
        </div>
      )}
    </figure>
  )
}
