import { CourseSequence } from '@/components/home/CourseSequence'
import { Family } from '@/components/home/Family'
import { Glossary } from '@/components/home/Glossary'
import { Hero } from '@/components/home/Hero'
import { Mission } from '@/components/home/Mission'
import { StartCta } from '@/components/home/StartCta'
import { courses, glossary, lessonHref, stats, tracks } from '@/lib/curriculum'

export default function HomePage() {
  const first = courses[0].lessons[0]
  const [web, languages] = tracks
  return (
    <>
      <Hero lessonCount={stats.lessons} firstLessonHref={lessonHref(first)} />
      <CourseSequence web={web} languages={languages} />
      <Glossary terms={glossary} />
      <Mission />
      <Family />
      <StartCta href={lessonHref(first)} minutes={first.minutes} title={first.title} />
    </>
  )
}
