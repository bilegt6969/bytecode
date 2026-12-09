import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DocsSidebar, MobileCourseNav } from '@/components/docs/CourseNav'
import { LessonContent } from '@/components/docs/LessonContent'
import { Pager } from '@/components/docs/Pager'
import { MarkComplete } from '@/components/learn/MarkComplete'
import { TableOfContents } from '@/components/docs/TableOfContents'
import { pathClasses } from '@/lib/path-colors'
import { absoluteUrl, excerpt, jsonLd, pageMetadata, SITE_URL } from '@/lib/seo'
import { allLessons, getLesson, lessonHref } from '@/lib/curriculum'

type Props = { params: Promise<{ course: string; lesson: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return allLessons.map((l) => ({ course: l.course, lesson: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course, lesson } = await params
  const found = getLesson(course, lesson)
  if (!found) return {}
  const { course: c, lesson: l } = found
  const fallback = `${c.name} хичээл ${l.number}. ${l.title}${l.term ? ` (${l.term})` : ''}`
  return pageMetadata({
    title: `${c.name}: ${l.title}`,
    description: excerpt(l.blocks) || fallback,
    path: lessonHref(l),
    type: 'article',
  })
}

export default async function LessonPage({ params }: Props) {
  const { course: courseSlug, lesson: lessonSlug } = await params
  const found = getLesson(courseSlug, lessonSlug)
  if (!found) notFound()
  const { course, lesson, previous, next } = found
  const colors = pathClasses[course.color]
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        name: lesson.title,
        description: excerpt(lesson.blocks),
        url: absoluteUrl(lessonHref(lesson)),
        inLanguage: 'mn',
        learningResourceType: 'Lesson',
        educationalLevel: 'Beginner',
        isAccessibleForFree: true,
        timeRequired: `PT${lesson.minutes}M`,
        ...(lesson.term ? { teaches: lesson.term } : {}),
        isPartOf: { '@type': 'Course', name: `${course.name} хичээл`, url: absoluteUrl(`/courses/${course.slug}`) },
        provider: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Хичээлүүд', item: absoluteUrl('/courses') },
          { '@type': 'ListItem', position: 2, name: course.name, item: absoluteUrl(`/courses/${course.slug}`) },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: absoluteUrl(lessonHref(lesson)) },
        ],
      },
    ],
  }

  return (
    <div className="mx-auto grid max-w-page px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[16rem_minmax(0,1fr)_13rem]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structured) }} />
      <DocsSidebar course={course} currentSlug={lesson.slug} />

      <article className="min-w-0 pb-8">
        <MobileCourseNav
          course={course}
          currentSlug={lesson.slug}
          label={`${course.name}: ${lesson.number} / ${course.lessons.length}`}
        />

        <div className="mx-auto max-w-[44rem] pt-8 sm:pt-12">
          <nav aria-label="Байршил" className="text-[0.9rem] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/courses" className="hover:text-fg">Хичээлүүд</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/courses/${course.slug}`} className="hover:text-fg">{course.name}</Link>
              </li>
            </ol>
          </nav>

          <header className="mt-6">
            <h1 className="text-title">{lesson.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.92rem] text-muted">
              {lesson.term && (
                <span lang="en" className={`rounded-full px-2.5 py-0.5 font-mono text-[0.85rem] ${colors.wash} ${colors.text}`}>
                  {lesson.term}
                </span>
              )}
              <span>
                Хичээл {lesson.number} / {course.lessons.length}
              </span>
              <span>≈ {lesson.minutes} мин</span>
              {lesson.examples > 0 && <span>{lesson.examples} жишээ</span>}
            </div>
          </header>

          <div className="mt-10">
            <LessonContent blocks={lesson.blocks} color={course.color} />
          </div>

          <MarkComplete id={`${course.slug}/${lesson.slug}`} />

          <Pager previous={previous} next={next} />
        </div>
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto py-12">
          <TableOfContents headings={lesson.headings} />
        </div>
      </aside>
    </div>
  )
}
