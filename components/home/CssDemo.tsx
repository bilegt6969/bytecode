'use client'

import { useState } from 'react'

const RULES = [
  { key: 'color', label: 'Өнгө', css: ['background: #8B5CF6;', 'color: white;'] },
  { key: 'space', label: 'Зай', css: ['padding: 32px;'] },
  { key: 'round', label: 'Булан', css: ['border-radius: 20px;'] },
  { key: 'shadow', label: 'Сүүдэр', css: ['box-shadow: 0 20px 40px #0006;'] },
] as const

type Key = (typeof RULES)[number]['key']

export function CssDemo() {
  const [on, setOn] = useState<Record<Key, boolean>>({ color: true, space: false, round: false, shadow: false })
  const toggle = (key: Key) => setOn((s) => ({ ...s, [key]: !s[key] }))

  const card: React.CSSProperties = {
    background: on.color ? '#8B5CF6' : '#FFFFFF',
    color: on.color ? '#FFFFFF' : '#111111',
    padding: on.space ? 32 : 12,
    borderRadius: on.round ? 20 : 0,
    boxShadow: on.shadow ? '0 20px 40px rgba(0,0,0,0.4)' : '0 0 0 rgba(0,0,0,0)',
    transitionProperty: 'background-color, color, padding, border-radius, box-shadow',
    transitionDuration: '320ms',
    transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
  }

  return (
    <div className="mx-auto max-w-[56rem]">
      <div role="group" aria-label="CSS шинж чанар нэмэх" className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-full border border-edge bg-surface p-1">
        {RULES.map((r) => (
          <button
            key={r.key}
            type="button"
            aria-pressed={on[r.key]}
            onClick={() => toggle(r.key)}
            className={`press h-9 rounded-full px-4 text-small font-medium ${on[r.key] ? 'bg-fg text-canvas' : 'text-muted hover:text-fg'}`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid overflow-hidden rounded-panel border border-edge bg-surface md:grid-cols-[1fr_1.1fr]">
        <pre className="border-b border-hairline p-6 font-mono text-[0.875rem] leading-[1.8] md:border-b-0 md:border-r">
          <code>
            <span className="block">
              <span className="text-violet-soft">.card</span> <span className="text-muted">{'{'}</span>
            </span>
            {RULES.filter((r) => on[r.key]).flatMap((r) =>
              r.css.map((line) => {
                const [prop, value] = line.split(': ')
                return (
                  <span key={line} className="block animate-fade-in pl-5">
                    <span className="text-sky-soft">{prop}</span>
                    <span className="text-muted">: </span>
                    <span className="text-fg">{value}</span>
                  </span>
                )
              }),
            )}
            <span className="block text-muted">{'}'}</span>
          </code>
        </pre>
        <div className="relative flex min-h-[17rem] items-center justify-center p-8">
          <div aria-hidden="true" className="dot-grid absolute inset-0" />
          <div style={card} className="relative w-full max-w-[16rem]">
            <p className="text-[1.125rem] font-semibold tracking-[-0.02em]">Сайн уу!</p>
            <p className="mt-1 text-[0.9375rem] opacity-80">Би CSS-ээр загварчлагдсан карт.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
