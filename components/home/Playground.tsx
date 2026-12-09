'use client'

import { useId, useMemo, useState } from 'react'

const START = `<h1>Сайн уу, Монгол!</h1>
<p>Миний анхны вэб хуудас.</p>
<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>`

// The preview is a sandboxed iframe with no permissions: markup renders, scripts never run.
const frame = (html: string) => `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;padding:22px 24px;font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;color:#111;background:#fff}
  h1{font-size:28px;line-height:1.15;margin:0 0 10px;letter-spacing:-.02em}
  p{margin:0 0 10px}
</style></head><body>${html}</body></html>`

export function Playground() {
  const [code, setCode] = useState(START)
  const id = useId()
  const lines = useMemo(() => code.split('\n').length, [code])
  const doc = useMemo(() => frame(code), [code])

  return (
    <div className="overflow-hidden rounded-panel border border-edge bg-surface text-left shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex h-11 items-center gap-2 border-b border-hairline px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-edge" />
        <span className="h-2.5 w-2.5 rounded-full bg-edge" />
        <span className="h-2.5 w-2.5 rounded-full bg-edge" />
        <span className="ml-3 font-mono text-[0.8rem] text-muted">index.html</span>
        {code !== START && (
          <button type="button" onClick={() => setCode(START)} className="press ml-auto rounded-full px-2.5 py-1 text-[0.8rem] text-muted hover:text-fg">
            Анхны байдал
          </button>
        )}
      </div>
      <div className="grid md:grid-cols-2">
        <div className="relative flex border-b md:min-h-[15rem] border-hairline md:border-b-0 md:border-r">
          <div aria-hidden="true" className="select-none py-4 pl-4 pr-3 text-right font-mono text-[0.875rem] leading-[1.7] text-faint/70">
            {Array.from({ length: lines }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <label htmlFor={id} className="sr-only">
            HTML код. Өөрчлөхөд үр дүн шууд шинэчлэгдэнэ.
          </label>
          <textarea
            id={id}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            wrap="off"
            className="min-w-0 flex-1 resize-none overflow-x-auto bg-transparent py-4 pr-4 font-mono text-[0.875rem] leading-[1.7] text-fg caret-sun outline-none [tab-size:2]"
            style={{ height: `${Math.max(lines, 6) * 1.7 + 2}rem` }}
          />
        </div>
        <div className="flex flex-col bg-white">
          <p className="border-b border-black/[0.06] px-4 py-2 font-mono text-[0.75rem] text-black/60">Үр дүн</p>
          <iframe title="Кодын үр дүн" sandbox="" srcDoc={doc} className="min-h-[13rem] w-full flex-1 bg-white" />
        </div>
      </div>
    </div>
  )
}
