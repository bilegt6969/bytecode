import type { Metadata } from 'next'
import Link from 'next/link'
import { Poster } from '@/components/brand/Poster'
import { stats, tracks } from '@/lib/curriculum'
import { formatMinutes } from '@/lib/format'
import { pathClasses } from '@/lib/path-colors'

export const metadata: Metadata = {
  title: 'Хичээлүүд',
  description: 'HTML, CSS, JavaScript-ийн хичээлүүд монгол хэлээр.',
}

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <header className="max-w-3xl">
        <h1 className="text-display">Хичээлүүд</h1>
        <p className="mt-5 max-w-xl text-body-lg text-graphite">
          {stats.lessons} хичээл, {stats.examples} ажиллуулж болох жишээ. Бүгд монгол хэлээр, үнэ төлбөргүй, бүртгэлгүйгээр.
        </p>
      </header>

      {tracks.map((track) => (
        <section key={track.slug} aria-labelledby={`track-${track.slug}`} className="mt-20">
          <div className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id={`track-${track.slug}`} className="text-h2">
              {track.title}
            </h2>
            <p className="max-w-md text-graphite">{track.description}</p>
          </div>
          <ul>
            {track.courses.map((course) => (
              <li key={course.slug} className="border-b border-line">
                <Link href={`/courses/${course.slug}`} className="group grid items-center gap-5 py-6 sm:grid-cols-[9rem_1fr_auto]">
                  <Poster course={course} className="hidden aspect-[16/10] rounded-[10px] sm:block" />
                  <div>
                    <h3 className="flex items-center gap-2.5 text-h3">
                      <span className={`h-2.5 w-2.5 rounded-full ${pathClasses[course.color].dot}`} aria-hidden="true" />
                      {course.name}
                    </h3>
                    <p className="mt-2 max-w-2xl text-graphite">{course.description}</p>
                  </div>
                  <p className="text-[0.95rem] sm:text-right">
                    {course.lessons.length ? (
                      <>
                        <span className="block font-medium">{course.lessons.length} хичээл</span>
                        <span className="text-graphite">≈ {formatMinutes(course.minutes)}</span>
                      </>
                    ) : (
                      <span className="text-graphite">Тун удахгүй</span>
                    )}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
