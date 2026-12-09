import Link from 'next/link'
import { CourseIcon } from '@/components/brand/CourseIcon'
import { Scribble } from '@/components/brand/Scribble'
import type { Course, Lesson } from '@/lib/curriculum'
import { lessonHref } from '@/lib/curriculum'
import { formatMinutes } from '@/lib/format'
import { pathClasses } from '@/lib/path-colors'

// Desktop diagram: one course node, five lesson nodes. Coordinates live in a 1000×600 space;
// x is a percentage of the width, y is pixels (the canvas is exactly 600px tall).
const SLOTS = [
  { x: 18, y: 262 },
  { x: 50, y: 262 },
  { x: 82, y: 262 },
  { x: 33, y: 448 },
  { x: 67, y: 448 },
]
const ROOT = { x: 50, y: 40, bottom: 120 } // root node is h-20 (80px)

function curve(x: number, y: number) {
  const sx = ROOT.x * 10
  const ex = x * 10
  const mid = (ROOT.bottom + y) / 2
  return `M${sx} ${ROOT.bottom} C${sx} ${mid}, ${ex} ${mid}, ${ex} ${y}`
}

function LessonNode({ lesson, course, className = '', style }: { lesson: Lesson; course: Course; className?: string; style?: React.CSSProperties }) {
  return (
    <Link
      href={lessonHref(lesson)}
      style={style}
      className={`press group block rounded-[12px] border border-edge bg-surface p-4 text-left hover:border-faint ${className}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="text-[0.9375rem] font-medium leading-snug tracking-[-0.01em] text-fg">{lesson.title}</span>
        <span className="font-mono text-[0.75rem] text-faint">{String(lesson.number).padStart(2, '0')}</span>
      </span>
      <span className="mt-1 block text-[0.8125rem] text-faint">≈ {formatMinutes(lesson.minutes)}</span>
      <span className={`mt-3 block border-t border-hairline pt-3 text-[0.8125rem] font-medium ${pathClasses[course.color].text}`}>
        Унших
      </span>
    </Link>
  )
}

export function LessonMap({ course }: { course: Course }) {
  const lessons = course.lessons.slice(0, SLOTS.length)
  const root = (
    <Link href={`/courses/${course.slug}`} className="press flex h-20 items-center rounded-[14px] border border-edge bg-raised px-4 text-left hover:border-faint">
      <span className="flex items-center gap-3">
        <CourseIcon course={course} />
        <span>
          <span className="block text-[1rem] font-semibold tracking-[-0.015em]">{course.name}</span>
          <span className="block text-[0.8125rem] text-faint">
            {course.lessons.length} хичээл, ≈ {formatMinutes(course.minutes)}
          </span>
        </span>
      </span>
    </Link>
  )

  return (
    <>
      {/* Desktop: node diagram */}
      <div className="relative mx-auto hidden h-[600px] max-w-[64rem] lg:block">
        <div aria-hidden="true" className="dot-grid absolute -inset-x-10 inset-y-0" />
        <svg aria-hidden="true" viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {SLOTS.slice(0, lessons.length).map((s, i) => (
            <path key={i} d={curve(s.x, s.y)} fill="none" stroke="#3A3A42" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="absolute w-[17rem] -translate-x-1/2" style={{ left: `${ROOT.x}%`, top: ROOT.y }}>
          {root}
          <span aria-hidden="true" className="pointer-events-none absolute left-full top-2 ml-4 w-40">
            <span className="block font-hand text-[1.5rem] leading-none text-muted">эндээс эхэл</span>
            <Scribble name="arrowLeft" className="mt-1 h-7 w-20 text-faint" />
          </span>
        </div>
        <ul>
          {lessons.map((lesson, i) => (
            <li key={lesson.slug} className="absolute w-[15.5rem] -translate-x-1/2" style={{ left: `${SLOTS[i].x}%`, top: SLOTS[i].y }}>
              <LessonNode lesson={lesson} course={course} />
            </li>
          ))}
        </ul>
      </div>

      {/* Phone and tablet: the same tree, vertical */}
      <div className="mx-auto max-w-md lg:hidden">
        {root}
        <ol className="ml-6 border-l border-edge">
          {lessons.map((lesson) => (
            <li key={lesson.slug} className="relative pl-6 pt-3">
              <span aria-hidden="true" className="absolute left-0 top-[2.1rem] h-px w-5 bg-edge" />
              <LessonNode lesson={lesson} course={course} />
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
