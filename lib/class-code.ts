// Progress codes: a student copies one from /progress and gives it to the teacher, who pastes it into
// /teachers/class. No account and no server: the code itself carries the name and the completed lessons.
//
// Format: "BC-" + base64url("1|<name>|<course>:<bits>,<course>:<bits>...").
// <bits> is a base64url bitset over the course's lessons in curriculum order. Courses are keyed by slug,
// so adding a course or appending lessons to one keeps older codes readable.

export interface CodeCourse {
  slug: string
  lessons: { id: string }[]
}

export interface ClassEntry {
  name: string
  /** Completed lesson ids, e.g. "html/html-introduction". */
  done: string[]
}

const PREFIX = 'BC-'
export const NAME_MAX = 40

function toB64url(bytes: Uint8Array): string {
  let s = ''
  bytes.forEach((b) => (s += String.fromCharCode(b)))
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromB64url(text: string): Uint8Array {
  const b64 = text.replace(/-/g, '+').replace(/_/g, '/')
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
  return Uint8Array.from(bin, (c) => c.charCodeAt(0))
}

export function encodeProgress(name: string, done: Set<string>, courses: CodeCourse[]): string {
  const clean = name.replace(/[|\n\r]/g, ' ').trim().slice(0, NAME_MAX)
  const parts = courses.map((c) => {
    const bits = new Uint8Array(Math.ceil(c.lessons.length / 8))
    c.lessons.forEach((l, i) => {
      if (done.has(l.id)) bits[i >> 3] |= 1 << (i & 7)
    })
    return `${c.slug}:${toB64url(bits)}`
  })
  return PREFIX + toB64url(new TextEncoder().encode(`1|${clean}|${parts.join(',')}`))
}

/** Returns null for anything that is not a valid code. Unknown courses and extra bits are ignored. */
export function decodeProgress(code: string, courses: CodeCourse[]): ClassEntry | null {
  const text = code.trim()
  if (!text.startsWith(PREFIX)) return null
  try {
    const payload = new TextDecoder('utf-8', { fatal: true }).decode(fromB64url(text.slice(PREFIX.length)))
    const [version, name, list] = payload.split('|')
    if (version !== '1' || !name || list === undefined) return null
    const done: string[] = []
    for (const part of list ? list.split(',') : []) {
      const [slug, b64] = part.split(':')
      const course = courses.find((c) => c.slug === slug)
      if (!course || b64 === undefined) continue
      const bits = fromB64url(b64)
      course.lessons.forEach((l, i) => {
        if ((bits[i >> 3] ?? 0) & (1 << (i & 7))) done.push(l.id)
      })
    }
    return { name: name.slice(0, NAME_MAX), done }
  } catch {
    return null
  }
}

/** Finds every code in pasted text (one per line, or mixed with other words). */
export function findCodes(text: string): string[] {
  return text.match(/BC-[A-Za-z0-9_-]+/g) ?? []
}
