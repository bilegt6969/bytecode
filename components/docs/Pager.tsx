import Link from 'next/link'
import type { Lesson } from '@/lib/curriculum'
import { getCourse, lessonHref } from '@/lib/curriculum'

function PagerLink({ lesson, direction }: { lesson: Lesson; direction: 'prev' | 'next' }) {
  const course = getCourse(lesson.course)!
  return (
    <Link
      href={lessonHref(lesson)}
      rel={direction}
      className={`group flex flex-1 flex-col gap-1 rounded-card border border-edge bg-surface px-5 py-4 transition-colors hover:border-faint ${
        direction === 'next' ? 'items-end text-right' : ''
      }`}
    >
      <span className="text-[0.85rem] text-muted">{direction === 'next' ? 'Дараагийн хичээл' : 'Өмнөх хичээл'}</span>
      <span className="font-medium">
        {course.name} {lesson.number}. {lesson.title}
      </span>
    </Link>
  )
}

export function Pager({ previous, next }: { previous?: Lesson; next?: Lesson }) {
  if (!previous && !next) return null
  return (
    <nav aria-label="Хичээл хооронд шилжих" className="mt-16 flex flex-col gap-3 border-t border-hairline pt-8 sm:flex-row">
      {previous ? <PagerLink lesson={previous} direction="prev" /> : <span className="hidden flex-1 sm:block" />}
      {next && <PagerLink lesson={next} direction="next" />}
    </nav>
  )
}
