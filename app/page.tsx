import { Closing } from '@/components/home/Closing'
import { CssDemo } from '@/components/home/CssDemo'
import { CurriculumTabs, type TabCourse } from '@/components/home/CurriculumTabs'
import { Faq } from '@/components/home/Faq'
import { Hero } from '@/components/home/Hero'
import { Impact } from '@/components/home/Impact'
import { JsDemo } from '@/components/home/JsDemo'
import { LessonMap } from '@/components/home/LessonMap'
import { Roadmap } from '@/components/home/Roadmap'
import { SectionHeading } from '@/components/home/SectionHeading'
import { courses, getCourse, lessonHref, stats } from '@/lib/curriculum'
import { formatMinutes } from '@/lib/format'
import type { Metadata } from 'next'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function HomePage() {
  const html = getCourse('html')!
  const first = html.lessons[0]
  const totalMinutes = courses.reduce((sum, c) => sum + c.minutes, 0)
  const tabCourses: TabCourse[] = courses.map((c) => ({
    slug: c.slug,
    name: c.name,
    color: c.color,
    mark: c.mark,
    summary: c.summary,
    minutesLabel: formatMinutes(c.minutes),
    lessons: c.lessons.map((l) => ({ href: lessonHref(l), number: l.number, title: l.title, term: l.term, minutes: l.minutes })),
  }))

  return (
    <>
      <Hero lessonCount={stats.lessons} firstLessonHref={lessonHref(first)} />

      <section id="impact" aria-labelledby="impact-title" className="scroll-mt-20 px-4 pt-16 sm:px-6 sm:pt-24">
        <SectionHeading
          id="impact-title"
          size="title"
          title="2023 оноос хойш."
          quiet="Бидний хийсэн ажил."
          lead="Bytecode-ийг залуучууд үүсгэн байгуулсан. Вэбсайтаас эхэлж, анги танхим, улсын сургууль хүртэл хүрсэн."
        />
        <div className="mt-12">
          <Impact lessonCount={stats.lessons} courseNames={courses.filter((c) => c.lessons.length).map((c) => c.name)} />
        </div>
      </section>

      <section aria-labelledby="step-html" className="px-4 pt-24 sm:px-6 sm:pt-36">
        <SectionHeading
          id="step-html"
          step="01"
          title="Бүтцээс эхэл."
          quiet="HTML"
          lead="Гарчиг, догол мөр, холбоос, зураг. Вэб хуудас бүр HTML-ээр эхэлдэг."
        />
        <div className="mt-14 sm:mt-16">
          <LessonMap course={html} />
        </div>
      </section>

      <section aria-labelledby="step-css" className="px-4 pt-28 sm:px-6 sm:pt-40">
        <SectionHeading
          id="step-css"
          step="02"
          title="Загвар нэм."
          quiet="CSS"
          lead="Өнгө, зай, булан, сүүдэр. Нэг мөр CSS хуудсыг хэрхэн өөрчилдгийг дарж үзээрэй."
        />
        <div className="mt-12">
          <CssDemo />
        </div>
      </section>

      <section aria-labelledby="step-js" className="px-4 pt-28 sm:px-6 sm:pt-40">
        <SectionHeading
          id="step-js"
          step="03"
          title="Амилуул."
          quiet="JavaScript"
          lead="Товч дарахад юу болохыг өөрөө шийднэ. Хуудас тань хэрэглэгчтэй харилцана."
        />
        <div className="mt-12">
          <JsDemo />
        </div>
      </section>

      <section id="curriculum" aria-labelledby="curriculum-title" className="scroll-mt-20 px-4 pt-28 sm:px-6 sm:pt-40">
        <SectionHeading
          id="curriculum-title"
          size="title"
          title="Бүрэн хөтөлбөр."
          quiet="Алхам алхмаар."
          lead={`${stats.lessons} хичээл, нийт ≈ ${formatMinutes(totalMinutes)}. Хичээл бүр өмнөхөө үргэлжлүүлнэ.`}
        />
        <div className="mt-12">
          <CurriculumTabs courses={tabCourses} />
        </div>
      </section>

      <section id="ultra" aria-labelledby="ultra-title" className="scroll-mt-20 px-4 pt-28 sm:px-6 sm:pt-40">
        <SectionHeading
          id="ultra-title"
          size="title"
          title="Bytecode Ultra."
          quiet="Дараагийн шат."
          lead="Хичээлийн цуглуулгаас бүрэн сургалтын орчин руу. Ихэнх нь төлөвлөгөө тул хийгдсэн, хийгдэж буй ажлыг тусад нь тэмдэглэв."
        />
        <div className="mt-12">
          <Roadmap />
        </div>
      </section>

      <section aria-labelledby="faq-title" className="px-4 pt-28 sm:px-6 sm:pt-40">
        <h2 id="faq-title" className="mx-auto mb-8 max-w-[52rem] text-title">
          Асуулт, хариулт.
        </h2>
        <Faq />
      </section>

      <Closing href={lessonHref(first)} minutes={first.minutes} />
    </>
  )
}
