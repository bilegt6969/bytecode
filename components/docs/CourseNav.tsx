import Link from 'next/link'
import type { Course } from '@/lib/curriculum'
import { courses, lessonHref } from '@/lib/curriculum'
import { pathClasses } from '@/lib/path-colors'

/** Course switcher + numbered lesson list. Shared by the desktop sidebar and the mobile menu. */
export function CourseNav({ course, currentSlug }: { course: Course; currentSlug?: string }) {
  const available = courses.filter((c) => c.lessons.length)
  return (
    <nav aria-label={`${course.name} хичээлүүд`}>
      <ul className="flex flex-wrap gap-1.5" aria-label="Хичээлийн төрөл">
        {available.map((c) => {
          const active = c.slug === course.slug
          return (
            <li key={c.slug}>
              <Link
                href={`/courses/${c.slug}`}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.85rem] transition-colors ${
                  active ? 'border-ink bg-ink text-paper' : 'border-line bg-white text-graphite hover:text-ink'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${pathClasses[c.color].dot}`} aria-hidden="true" />
                {c.name}
              </Link>
            </li>
          )
        })}
      </ul>

      <Link
        href={`/courses/${course.slug}`}
        aria-current={!currentSlug ? 'page' : undefined}
        className={`mt-6 block text-[0.95rem] font-semibold ${!currentSlug ? 'text-ink' : 'text-ink/80 hover:text-ink'}`}
      >
        {course.name}: тойм
      </Link>

      <ol className="mt-3 space-y-0.5 border-l border-line">
        {course.lessons.map((lesson) => {
          const active = lesson.slug === currentSlug
          return (
            <li key={lesson.slug}>
              <Link
                href={lessonHref(lesson)}
                aria-current={active ? 'page' : undefined}
                className={`-ml-px flex gap-3 border-l-2 py-1.5 pl-4 pr-2 text-[0.92rem] leading-snug transition-colors ${
                  active
                    ? `${pathClasses[course.color].border} font-medium text-ink`
                    : 'border-transparent text-graphite hover:border-line hover:text-ink'
                }`}
              >
                <span className="w-5 shrink-0 font-mono text-[0.78rem] leading-[1.6] text-graphite/80">{lesson.number}</span>
                <span>{lesson.title}</span>
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function DocsSidebar({ course, currentSlug }: { course: Course; currentSlug?: string }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain py-10 pr-6">
        <CourseNav course={course} currentSlug={currentSlug} />
      </div>
    </aside>
  )
}

/** Mobile: native <details>, works without JavaScript. */
export function MobileCourseNav({ course, currentSlug, label }: { course: Course; currentSlug?: string; label: string }) {
  return (
    <details className="group sticky top-16 z-30 -mx-4 border-b border-line bg-paper/95 backdrop-blur-md sm:-mx-6 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[0.95rem] sm:px-6 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${pathClasses[course.color].dot}`} aria-hidden="true" />
          {label}
        </span>
        <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true">
          <path d="m5 8 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </summary>
      <div className="max-h-[70vh] overflow-y-auto px-4 pb-6 pt-2 sm:px-6">
        <CourseNav course={course} currentSlug={currentSlug} />
      </div>
    </details>
  )
}
