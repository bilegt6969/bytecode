'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { CourseIcon } from '@/components/brand/CourseIcon'
import type { PathColor } from '@/lib/curriculum'

export interface TabCourse {
  slug: string
  name: string
  color: PathColor
  mark: string
  summary: string
  minutesLabel: string
  lessons: { href: string; number: number; title: string; term?: string; minutes: number }[]
}

export function CurriculumTabs({ courses }: { courses: TabCourse[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const course = courses[active]

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKey = (e: React.KeyboardEvent) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (active + delta + courses.length) % courses.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="mx-auto max-w-[60rem]">
      <div role="tablist" aria-label="Хичээлүүд" onKeyDown={onKey} className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 sm:mx-0 sm:justify-center sm:px-0">
        {courses.map((c, i) => (
          <button
            key={c.slug}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            id={`tab-${c.slug}`}
            aria-selected={i === active}
            aria-controls={`panel-${c.slug}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`press inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-small font-medium ${
              i === active ? 'bg-raised text-fg ring-1 ring-edge' : 'text-faint hover:text-fg'
            }`}
          >
            <CourseIcon course={c} size="sm" />
            {c.name}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${course.slug}`} aria-labelledby={`tab-${course.slug}`} className="mt-8 rounded-panel border border-edge bg-surface">
        <div className="flex flex-col gap-2 border-b border-hairline p-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-h2">{course.name}</p>
            <p className="mt-1 max-w-md text-small text-muted">{course.summary}</p>
          </div>
          {course.lessons.length > 0 && (
            <p className="shrink-0 text-small text-faint">
              {course.lessons.length} хичээл, ≈ {course.minutesLabel}
            </p>
          )}
        </div>

        {course.lessons.length > 0 ? (
          <>
            <ol className="grid gap-x-8 p-3 sm:grid-cols-2">
              {course.lessons.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex items-baseline gap-3 rounded-[10px] px-3 py-2.5 transition-colors duration-150 hover:bg-raised">
                    <span className="w-6 shrink-0 font-mono text-[0.75rem] text-faint">{String(l.number).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1 text-[0.9375rem] leading-snug">
                      {l.title}
                      {l.term && <span className="ml-2 font-mono text-[0.75rem] text-faint">{l.term}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="border-t border-hairline p-4 text-center">
              <Link href={course.lessons[0].href} className="btn-ghost h-10">
                {course.name}-ийн эхний хичээл
              </Link>
            </div>
          </>
        ) : (
          <div className="p-10 text-center">
            <p className="text-h3">Тун удахгүй</p>
            <p className="mx-auto mt-2 max-w-sm text-small text-muted">
              {course.name}-ийн хичээлүүдийг монгол хэлээр бичиж байна. Тэр хооронд вэбийн хичээлүүдээс эхлээрэй.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
