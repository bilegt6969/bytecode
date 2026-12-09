'use client'

import Link from 'next/link'
import { useProgress } from './progress-store'
import { TeacherCode } from './TeacherCode'

export interface DashCourse {
  slug: string
  name: string
  lessons: { id: string; href: string; title: string }[]
}

export function ProgressDashboard({ courses }: { courses: DashCourse[] }) {
  const { done, reset } = useProgress()
  if (done === null) return <p className="text-muted">Ачаалж байна…</p>

  const total = courses.reduce((n, c) => n + c.lessons.length, 0)
  const finished = courses.reduce((n, c) => n + c.lessons.filter((l) => done.has(l.id)).length, 0)

  return (
    <div>
      <p className="text-lead text-muted">
        Нийт {total} хичээлээс <span className="font-mono text-fg">{finished}</span>-ийг дуусгасан.
      </p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {courses.map((c) => {
          const count = c.lessons.filter((l) => done.has(l.id)).length
          const pct = c.lessons.length ? Math.round((count / c.lessons.length) * 100) : 0
          const nextLesson = c.lessons.find((l) => !done.has(l.id))
          return (
            <li key={c.slug} className="rounded-card border border-hairline bg-surface p-5">
              <div className="flex items-baseline justify-between gap-4">
                <Link href={`/courses/${c.slug}`} className="text-h3 hover:underline">
                  {c.name}
                </Link>
                <span className="font-mono text-small text-muted">
                  {count} / {c.lessons.length}
                </span>
              </div>
              <div
                className="mt-4 h-1.5 overflow-hidden rounded-full bg-raised"
                role="progressbar"
                aria-label={`${c.name} ахиц`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
              >
                <div className="h-full rounded-full bg-fg transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-4 text-small text-muted">
                {nextLesson ? (
                  <>
                    Дараагийнх:{' '}
                    <Link href={nextLesson.href} className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
                      {nextLesson.title}
                    </Link>
                  </>
                ) : (
                  'Бүх хичээлийг дуусгасан. Баяр хүргэе!'
                )}
              </p>
            </li>
          )
        })}
      </ul>
      <TeacherCode courses={courses} done={done} />
      {finished > 0 && (
        <button type="button" onClick={reset} className="mt-10 text-small text-faint underline underline-offset-4 hover:text-muted">
          Ахицаа цэвэрлэх
        </button>
      )}
    </div>
  )
}
