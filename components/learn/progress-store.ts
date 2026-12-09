'use client'

import { useCallback, useEffect, useState } from 'react'

// Lesson completion kept only in this browser (see /privacy). Keys look like "html/html-introduction".
const KEY = 'bytecode:done:v1'
const EVENT = 'bytecode:progress'

function read(): Set<string> {
  try {
    const raw = window.localStorage.getItem(KEY)
    const list: unknown = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [])
  } catch {
    return new Set()
  }
}

function write(done: Set<string>) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...done]))
  } catch {
    // Storage blocked (private mode): progress simply is not remembered.
  }
  window.dispatchEvent(new Event(EVENT))
}

/** Returns the completed-lesson set (null until mounted, to avoid a hydration mismatch) and a toggle. */
export function useProgress() {
  const [done, setDone] = useState<Set<string> | null>(null)

  useEffect(() => {
    const sync = () => setDone(read())
    sync()
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const toggle = useCallback((id: string) => {
    const next = read()
    if (next.has(id)) next.delete(id)
    else next.add(id)
    write(next)
  }, [])

  const reset = useCallback(() => write(new Set()), [])

  return { done, toggle, reset }
}
