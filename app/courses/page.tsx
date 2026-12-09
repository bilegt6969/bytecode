import type { Metadata } from 'next'
import Link from 'next/link'
import { CourseIcon } from '@/components/brand/CourseIcon'
import { OfflineDownload } from '@/components/offline/OfflineDownload'
import { courses, stats, tracks } from '@/lib/curriculum'
import { coursePaths } from '@/lib/offline'
import { formatMinutes } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Хичээлүүд',
  description: 'HTML, CSS, JavaScript, Python, C++-ийн үнэ төлбөргүй хичээлүүд монгол хэлээр. Вэб хөгжүүлэлт, програмчлалын үндэс, олимпиадын бодлогыг эхнээс нь сур.',
  path: '/courses',
})

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-[56rem] px-4 pb-16 pt-20 sm:px-6 sm:pt-28">
      <header className="text-center">
        <h1 className="text-display">
          Хичээлүүд.
          <span className="block text-faint">Монгол хэлээр.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lead text-muted">
          {stats.lessons} хичээл, {stats.examples} ажиллуулж болох жишээ. Үнэ төлбөргүй, бүртгэлгүй.
        </p>
        <div className="flex justify-center">
          <OfflineDownload paths={['/courses', ...courses.flatMap(coursePaths)]} label="Бүх хичээлийг офлайнд татах" />
        </div>
      </header>

      {tracks.map((track) => (
        <section key={track.slug} aria-labelledby={`track-${track.slug}`} className="mt-20">
          <div className="flex flex-col gap-1 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id={`track-${track.slug}`} className="text-h2">
              {track.title}
            </h2>
            <p className="text-small text-faint">{track.description}</p>
          </div>
          <ul className="overflow-hidden rounded-panel border border-edge bg-surface">
            {track.courses.map((course) => (
              <li key={course.slug} className="border-b border-hairline last:border-0">
                <Link
                  href={`/courses/${course.slug}`}
                  className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 p-5 transition-colors duration-150 hover:bg-raised sm:grid-cols-[auto_1fr_auto]"
                >
                  <CourseIcon course={course} size="lg" />
                  <span>
                    <span className="block text-h3">{course.name}</span>
                    <span className="mt-0.5 block text-small text-muted">{course.summary}</span>
                  </span>
                  <span className="col-start-2 text-small text-faint sm:col-start-auto sm:text-right">
                    {course.lessons.length ? (
                      <>
                        {course.lessons.length} хичээл
                        <span className="block">≈ {formatMinutes(course.minutes)}</span>
                      </>
                    ) : (
                      'Тун удахгүй'
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
