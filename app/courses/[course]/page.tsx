import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CourseIcon } from '@/components/brand/CourseIcon'
import { DocsSidebar, MobileCourseNav } from '@/components/docs/CourseNav'
import { courses, getCourse, lessonHref } from '@/lib/curriculum'
import { OfflineDownload } from '@/components/offline/OfflineDownload'
import { formatMinutes } from '@/lib/format'
import { coursePaths } from '@/lib/offline'
import { absoluteUrl, jsonLd, pageMetadata, SITE_URL } from '@/lib/seo'

type Props = { params: Promise<{ course: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).course)
  if (!course) return {}
  const meta = pageMetadata({
    title: `${course.name} хичээл монгол хэлээр`,
    description: course.description,
    path: `/courses/${course.slug}`,
  })
  // A course without lessons is a "coming soon" page: keep it out of search results until it has content.
  return course.lessons.length ? meta : { ...meta, robots: { index: false, follow: true } }
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).course)
  if (!course) notFound()
  const ready = course.lessons.length > 0
  const available = courses.filter((c) => c.lessons.length)
  const structured = ready && {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${course.name} хичээл`,
    description: course.description,
    url: absoluteUrl(`/courses/${course.slug}`),
    inLanguage: 'mn',
    isAccessibleForFree: true,
    educationalLevel: 'Beginner',
    provider: { '@id': `${SITE_URL}/#organization` },
    hasPart: course.lessons.map((l) => ({
      '@type': 'LearningResource',
      name: l.title,
      url: absoluteUrl(lessonHref(l)),
      position: l.number,
    })),
  }

  return (
    <div className="mx-auto grid max-w-page px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      {structured && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />}
      {ready ? (
        <DocsSidebar course={course} />
      ) : (
        <div className="hidden lg:block" />
      )}
      <div className="min-w-0 pb-8">
        {ready && <MobileCourseNav course={course} label={`${course.name}: ${course.lessons.length} хичээл`} />}

        <header className="pt-10 sm:pt-16">
          <CourseIcon course={course} size="lg" />
          <h1 className="mt-6 text-display">{course.name}</h1>
          <p className="mt-5 max-w-2xl text-lead text-muted">{course.description}</p>

          {ready ? (
            <>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <dt className="text-small text-faint">Хичээл</dt>
                  <dd className="mt-0.5 text-h2">{course.lessons.length}</dd>
                </div>
                <div>
                  <dt className="text-small text-faint">Жишээ</dt>
                  <dd className="mt-0.5 text-h2">{course.lessons.reduce((s, l) => s + l.examples, 0)}</dd>
                </div>
                <div>
                  <dt className="text-small text-faint">Унших хугацаа</dt>
                  <dd className="mt-0.5 text-h2">≈ {formatMinutes(course.minutes)}</dd>
                </div>
              </dl>
              <Link
                href={lessonHref(course.lessons[0])}
                className="mt-9 inline-flex rounded-full bg-fg px-6 py-3.5 font-medium text-fg press"
              >
                Эхний хичээлээс эхлэх
              </Link>
              <OfflineDownload paths={coursePaths(course)} label="Офлайнд татах" />
            </>
          ) : (
            <div className="mt-10 max-w-xl rounded-card border border-edge bg-surface p-6">
              <h2 className="text-h3">Энэ хичээл бэлтгэгдэж байна</h2>
              <p className="mt-2 text-muted">
                {course.name}-ийн хичээлүүдийг монгол хэлээр бичиж байна. Тэр хооронд бэлэн байгаа хичээлүүдээс эхлээрэй.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {available.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses/${c.slug}`} className="inline-flex rounded-full border border-hairline px-4 py-2 text-[0.95rem] hover:border-faint">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </header>

        {ready && (
          <section aria-labelledby="contents-title" className="mt-20">
            <h2 id="contents-title" className="text-h2">
              Агуулга
            </h2>
            <ol className="mt-6 overflow-hidden rounded-panel border border-edge bg-surface">
              {course.lessons.map((lesson) => (
                <li key={lesson.slug} className="border-b border-hairline last:border-0">
                  <Link href={lessonHref(lesson)} className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 px-5 py-4 transition-colors duration-150 hover:bg-raised">
                    <span className="font-mono text-[0.8rem] text-faint">{String(lesson.number).padStart(2, '0')}</span>
                    <span>
                      <span className="font-medium">{lesson.title}</span>
                      {lesson.term && (
                        <span lang="en" className="ml-2.5 font-mono text-[0.85rem] text-muted">
                          {lesson.term}
                        </span>
                      )}
                    </span>
                    <span className="text-small text-faint">≈ {lesson.minutes} мин</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  )
}
