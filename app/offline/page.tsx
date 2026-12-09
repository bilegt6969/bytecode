import type { Metadata } from 'next'
import { StoredCourses } from '@/components/offline/StoredCourses'
import { coursePaths } from '@/lib/offline'
import { courses } from '@/lib/curriculum'

export const metadata: Metadata = {
  title: 'Интернэт холболтгүй байна',
  robots: { index: false, follow: false },
}

// Shown by the service worker when a page that was never downloaded is opened offline.
export default function OfflinePage() {
  const items = courses.filter((c) => c.lessons.length).map((c) => ({ slug: c.slug, name: c.name, paths: coursePaths(c) }))
  return (
    <div className="mx-auto max-w-page px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
      <h1 className="text-display">
        Интернэт алга.
        <span className="block text-faint">Татсан хичээлээ үзээрэй.</span>
      </h1>
      <p className="mt-6 max-w-xl text-lead text-muted">
        Энэ хуудсыг өмнө нь татаагүй тул одоо нээж чадсангүй. Энэ төхөөрөмжид хадгалсан хичээлүүд:
      </p>
      <StoredCourses items={items} />
    </div>
  )
}
