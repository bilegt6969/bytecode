import Link from 'next/link'
import { Poster } from '@/components/brand/Poster'
import { Scribble } from '@/components/brand/Scribble'
import type { Course, Track } from '@/lib/curriculum'
import { pathClasses } from '@/lib/path-colors'
import { formatMinutes } from '@/lib/format'

function CourseCard({ course, step }: { course: Course; step?: number }) {
  const ready = course.lessons.length > 0
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group block overflow-hidden rounded-card border border-line bg-white transition-colors hover:border-ink/30"
    >
      <Poster course={course} className="aspect-[16/10]" />
      <div className="p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-h3">{course.name}</h3>
          {step !== undefined && <span className="font-mono text-[0.85rem] text-graphite">{step}</span>}
        </div>
        <p className="mt-1.5 text-graphite">{course.summary}</p>
        <p className="mt-5 flex items-center gap-2 text-[0.9rem]">
          <span className={`h-2 w-2 rounded-full ${pathClasses[course.color].dot}`} aria-hidden="true" />
          {ready ? (
            <span>
              {course.lessons.length} хичээл, ≈ {formatMinutes(course.minutes)}
            </span>
          ) : (
            <span className="text-graphite">Тун удахгүй</span>
          )}
        </p>
      </div>
    </Link>
  )
}

export function CourseSequence({ web, languages }: { web: Track; languages: Track }) {
  return (
    <section aria-labelledby="courses-title" className="mx-auto max-w-page px-4 pt-28 sm:px-6 sm:pt-36">
      <div className="max-w-2xl">
        <h2 id="courses-title" className="text-h1">
          Юунаас эхлэх вэ?
          <span className="block text-graphite">Вэбээс. Дарааллаар нь.</span>
        </h2>
        <p className="mt-5 max-w-xl text-body-lg text-graphite">{web.description}</p>
      </div>

      <ol className="relative mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
        {web.courses.map((course, i) => (
          <li key={course.slug} className="relative">
            <CourseCard course={course} step={i + 1} />
            {i < web.courses.length - 1 && (
              <div className="pointer-events-none absolute -right-9 top-[18%] z-10 hidden w-16 md:block" aria-hidden="true">
                <Scribble name="arrowUpRight" className="h-10 w-14 text-ink" />
              </div>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-4 hidden font-hand text-[1.5rem] text-graphite md:block" aria-hidden="true">
        бүтэц, дараа нь загвар, эцэст нь үйлдэл
      </p>

      <div className="mt-20 border-t border-line pt-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h3 className="text-h2">{languages.title}</h3>
          <p className="text-graphite">{languages.description}</p>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {languages.courses.map((course) => (
            <li key={course.slug}>
              <Link
                href={`/courses/${course.slug}`}
                className="flex items-center justify-between rounded-card border border-line bg-white px-5 py-4 transition-colors hover:border-ink/30"
              >
                <span className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${pathClasses[course.color].dot}`} aria-hidden="true" />
                  <span className="font-medium">{course.name}</span>
                </span>
                <span className="text-[0.9rem] text-graphite">
                  {course.lessons.length ? `${course.lessons.length} хичээл` : 'Тун удахгүй'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
