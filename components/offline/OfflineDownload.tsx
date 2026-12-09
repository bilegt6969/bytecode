'use client'

import { useEffect, useState } from 'react'
import { countStored, downloadPages, offlineSupported, removePages } from './offline'

type State =
  | { kind: 'checking' }
  | { kind: 'unsupported' }
  | { kind: 'idle'; stored: number }
  | { kind: 'busy'; done: number }
  | { kind: 'ready' }
  | { kind: 'failed' }

/** "Download for offline" button for a set of pages (a course, or every course). */
export function OfflineDownload({ paths, label }: { paths: string[]; label: string }) {
  const [state, setState] = useState<State>({ kind: 'checking' })
  const total = paths.length
  const key = paths.join('|')

  useEffect(() => {
    let live = true
    const check = async () => {
      if (!offlineSupported()) return { kind: 'unsupported' } as const
      const stored = await countStored(paths)
      return stored === total ? ({ kind: 'ready' } as const) : ({ kind: 'idle', stored } as const)
    }
    check().then((next) => live && setState(next))
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, total])

  async function download() {
    setState({ kind: 'busy', done: 0 })
    try {
      await downloadPages(paths, (done) => setState({ kind: 'busy', done }))
      setState({ kind: 'ready' })
    } catch {
      setState({ kind: 'failed' })
    }
  }

  async function remove() {
    await removePages(paths)
    setState({ kind: 'idle', stored: 0 })
  }

  if (state.kind === 'checking' || state.kind === 'unsupported') return null

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 text-small" aria-live="polite">
      {state.kind === 'ready' ? (
        <>
          <span className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-fg">
            <span aria-hidden="true" className="text-leaf-soft">✓</span> Интернэтгүй үед ч нээгдэнэ
          </span>
          <button type="button" onClick={download} className="text-muted underline-offset-4 hover:underline">
            Шинэчлэх
          </button>
          <button type="button" onClick={remove} className="text-muted underline-offset-4 hover:underline">
            Устгах
          </button>
        </>
      ) : state.kind === 'busy' ? (
        <span className="inline-flex items-center gap-3 rounded-full border border-hairline px-4 py-2 text-fg">
          Татаж байна… {state.done}/{total}
          <progress max={total} value={state.done} className="h-1.5 w-24" />
        </span>
      ) : (
        <>
          <button
            type="button"
            onClick={download}
            className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-fg hover:border-faint"
          >
            <span aria-hidden="true">↓</span> {label}
          </button>
          <span className="text-faint">
            {state.kind === 'failed'
              ? 'Татаж чадсангүй. Интернэтээ шалгаад дахин оролдоно уу.'
              : state.stored > 0
                ? `${state.stored}/${total} хуудас аль хэдийн хадгалагдсан`
                : 'Нэг удаа татаад интернэтгүй үед уншина'}
          </span>
        </>
      )}
    </div>
  )
}
