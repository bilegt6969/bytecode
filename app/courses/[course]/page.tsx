import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Poster } from '@/components/brand/Poster'
import { Sticker } from '@/components/brand/Sticker'
import { DocsSidebar, MobileCourseNav } from '@/components/docs/CourseNav'
import { courses, getCourse, lessonHref } from '@/lib/curriculum'
import { formatMinutes } from '@/lib/format'

type Props = { params: Promise<{ course: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).course)
  return course ? { title: `${course.name} хичээл`, description: course.description } : {}
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).course)
  if (!course) notFound()
  const ready = course.lessons.length > 0
  const available = courses.filter((c) => c.lessons.length)

  return (
    <div className="mx-auto grid max-w-page px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      {ready ? (
        <DocsSidebar course={course} />
      ) : (
        <div className="hidden lg:block" />
      )}
      <div className="min-w-0 pb-8">
        {ready && <MobileCourseNav course={course} label={`${course.name}: ${course.lessons.length} хичээл`} />}

        <header className="pt-8 sm:pt-12">
          <div className="relative">
            <Poster course={course} className="aspect-[16/6] rounded-frame" />
            <Sticker color={course.color} tilt={-5} className="absolute -bottom-4 left-6 text-[1.1rem]">
              {course.mark}
            </Sticker>
          </div>
          <h1 className="mt-12 text-display">{course.name}</h1>
          <p className="mt-5 max-w-2xl text-body-lg text-graphite">{course.description}</p>

          {ready ? (
            <>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <dt className="text-[0.85rem] text-graphite">Хичээл</dt>
                  <dd className="text-h3">{course.lessons.length}</dd>
                </div>
                <div>
                  <dt className="text-[0.85rem] text-graphite">Жишээ</dt>
                  <dd className="text-h3">{course.lessons.reduce((s, l) => s + l.examples, 0)}</dd>
                </div>
                <div>
                  <dt className="text-[0.85rem] text-graphite">Унших хугацаа</dt>
                  <dd className="text-h3">≈ {formatMinutes(course.minutes)}</dd>
                </div>
              </dl>
              <Link
                href={lessonHref(course.lessons[0])}
                className="mt-9 inline-flex rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-transform active:scale-[0.98]"
              >
                Эхний хичээлээс эхлэх
              </Link>
            </>
          ) : (
            <div className="mt-10 max-w-xl rounded-card border border-line bg-white p-6">
              <h2 className="text-h3">Энэ хичээл бэлтгэгдэж байна</h2>
              <p className="mt-2 text-graphite">
                {course.name}-ийн хичээлүүдийг монгол хэлээр бичиж байна. Тэр хооронд бэлэн байгаа хичээлүүдээс эхлээрэй.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {available.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses/${c.slug}`} className="inline-flex rounded-full border border-line px-4 py-2 text-[0.95rem] hover:border-ink/30">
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
            <ol className="mt-6 border-t border-line">
              {course.lessons.map((lesson) => (
                <li key={lesson.slug} className="border-b border-line">
                  <Link href={lessonHref(lesson)} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-4">
                    <span className="font-mono text-[0.85rem] text-graphite">{String(lesson.number).padStart(2, '0')}</span>
                    <span>
                      <span className="font-medium group-hover:underline group-hover:underline-offset-4">{lesson.title}</span>
                      {lesson.term && (
                        <span lang="en" className="ml-2.5 font-mono text-[0.85rem] text-graphite">
                          {lesson.term}
                        </span>
                      )}
                    </span>
                    <span className="text-[0.85rem] text-graphite">≈ {lesson.minutes} мин</span>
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
