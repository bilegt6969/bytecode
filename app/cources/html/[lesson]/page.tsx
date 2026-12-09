import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BottomNav from '@/app/BottomNavy'
import HtmlLessonContent from '@/components/HtmlLessonContent'
import Sidebar from '@/components/dashbar-html'
import { getHtmlLesson, htmlLessons } from '@/lib/html-lessons'

type LessonPageProps = {
  params: Promise<{ lesson: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return htmlLessons.map(({ id }) => ({ lesson: id }))
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { lesson: id } = await params
  const lesson = getHtmlLesson(id)
  return lesson ? { title: `${lesson.title} | Bytecode` } : {}
}

export default async function HtmlLessonPage({ params }: LessonPageProps) {
  const { lesson: id } = await params
  const lesson = getHtmlLesson(id)
  if (!lesson) notFound()

  return (
    <div>
      <BottomNav
        lessons={htmlLessons.map(({ id, navigationTitle }) => ({
          id,
          navigationTitle,
        }))}
      />
      <div className="grid grid-cols-5 gap-x-4">
        <Sidebar />
        <HtmlLessonContent content={lesson.content} />
      </div>
    </div>
  )
}
