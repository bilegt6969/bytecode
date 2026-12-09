import type { Metadata } from 'next'
import Link from 'next/link'
import { ClassProgress } from '@/components/teachers/ClassProgress'
import { courses } from '@/lib/curriculum'

export const metadata: Metadata = {
  title: 'Ангийн ахиц',
  description: 'Сурагчдын ахицын кодыг буулгаж, анги бүхэлдээ хаана явааг харах.',
  alternates: { canonical: '/teachers/class' },
  robots: { index: false, follow: true },
}

export default function ClassPage() {
  const data = courses
    .filter((c) => c.lessons.length)
    .map((c) => ({ slug: c.slug, name: c.name, lessons: c.lessons.map((l) => ({ id: `${c.slug}/${l.slug}` })) }))
  return (
    <div className="mx-auto max-w-page px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
      <h1 className="text-display">
        Ангийн ахиц.
        <span className="block text-faint">Кодоор, бүртгэлгүй.</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lead text-muted">
        Сурагчид{' '}
        <Link href="/progress" className="text-fg underline decoration-edge underline-offset-4">
          Миний ахиц
        </Link>{' '}
        хуудаснаас кодоо хуулж илгээнэ. Кодуудыг доор буулгаарай. Нэг сурагч шинэ код илгээвэл хуучных нь солигдоно.
      </p>
      <div className="mt-12">
        <ClassProgress courses={data} />
      </div>
    </div>
  )
}
