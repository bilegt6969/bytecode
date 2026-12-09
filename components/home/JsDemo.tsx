'use client'

import { useState } from 'react'

export function JsDemo() {
  const [count, setCount] = useState(0)

  return (
    <div className="mx-auto grid max-w-[56rem] overflow-hidden rounded-panel border border-edge bg-surface md:grid-cols-[1.2fr_1fr]">
      <pre className="overflow-x-auto border-b border-hairline p-6 font-mono text-[0.875rem] leading-[1.8] md:border-b-0 md:border-r">
        <code>
          <span className="block">
            <span className="text-violet-soft">let</span> <span className="text-fg">count</span> <span className="text-muted">=</span>{' '}
            <span className="text-sun-soft">0</span>
            <span className="text-muted">;</span>
          </span>
          <span className="block h-[1.8em]" />
          <span className="block">
            <span className="text-fg">button</span>
            <span className="text-muted">.</span>
            <span className="text-sky-soft">addEventListener</span>
            <span className="text-muted">(</span>
            <span className="text-leaf-soft">&apos;click&apos;</span>
            <span className="text-muted">, () =&gt; {'{'}</span>
          </span>
          {/* Re-keyed on every click so the highlight replays. */}
          <span key={count} className={`-mx-6 block px-6 pl-11 ${count ? 'animate-[flash_700ms_ease-out]' : ''}`}>
            <span className="text-fg">count</span> <span className="text-muted">=</span> <span className="text-fg">count</span> <span className="text-muted">+</span>{' '}
            <span className="text-sun-soft">1</span>
            <span className="text-muted">;</span>
            <span className="ml-3 font-hand text-[1.125rem] leading-none text-faint">{`// одоо ${count}`}</span>
          </span>
          <span className="block pl-5">
            <span className="text-fg">output</span>
            <span className="text-muted">.</span>
            <span className="text-sky-soft">textContent</span> <span className="text-muted">=</span> <span className="text-fg">count</span>
            <span className="text-muted">;</span>
          </span>
          <span className="block text-muted">{'});'}</span>
        </code>
      </pre>
      <div className="relative flex min-h-[15rem] flex-col items-center justify-center gap-5 p-8">
        <div aria-hidden="true" className="dot-grid absolute inset-0" />
        <output aria-live="polite" className="relative font-mono text-[3.5rem] font-medium leading-none tracking-[-0.04em] tabular-nums">
          {count}
        </output>
        <button type="button" onClick={() => setCount((c) => c + 1)} className="btn-primary relative">
          Дар
        </button>
        <span aria-hidden="true" className="relative font-hand text-[1.375rem] text-muted">
          дараад кодыг ажиглаарай
        </span>
      </div>
    </div>
  )
}
