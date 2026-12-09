import type { Metadata } from 'next'
import { ProgressDashboard, type DashCourse } from '@/components/learn/ProgressDashboard'
import { courses, lessonHref } from '@/lib/curriculum'

export const metadata: Metadata = {
  title: 'Миний ахиц',
  description: 'Дуусгасан хичээлүүд, үргэлжлүүлэх хичээл.',
  robots: { index: false },
}

export default function ProgressPage() {
  const data: DashCourse[] = courses
    .filter((c) => c.lessons.length)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      lessons: c.lessons.map((l) => ({ id: `${c.slug}/${l.slug}`, href: lessonHref(l), title: l.title })),
    }))
  return (
    <div className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <h1 className="text-display">
        Миний ахиц.
        <span className="block text-faint">Бүртгэлгүй.</span>
      </h1>
      <p className="mt-6 max-w-xl text-body text-muted">
        Ахиц зөвхөн энэ төхөөрөмжийн хөтөчид хадгалагдана. Өөр төхөөрөмж дээр тусдаа тоологдоно.
      </p>
      <div className="mt-12">
        <ProgressDashboard courses={data} />
      </div>
    </div>
  )
}
