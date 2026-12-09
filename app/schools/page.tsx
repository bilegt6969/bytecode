import type { Metadata } from 'next'
import Link from 'next/link'
import { courses } from '@/lib/curriculum'
import { CLASSROOM, PARTNER_SCHOOLS } from '@/lib/site/facts'
import { pageMetadata } from '@/lib/seo'
import { SchoolJoinForm } from '@/components/teachers/SchoolJoinForm'

export const metadata: Metadata = pageMetadata({
  title: 'Сургуулиудад',
  description: 'Bytecode-ийн монгол хэл дээрх програмчлалын хөтөлбөрийг сургуульдаа үнэ төлбөргүй ашиглах.',
  path: '/schools',
})

const OFFER = [
  { t: 'Үнэ төлбөргүй хөтөлбөр', d: 'Бүх хичээл, жишээ, дасгалыг сургуульдаа төлбөргүй ашиглана.' },
  { t: 'Интернэтгүй ажиллана', d: 'Хичээлүүдийг компьютер, утсанд нэг удаа татвал интернэт тасарсан ч нээгдэнэ. Хэвлэж тарааж бас болно.' },
  { t: 'Ангийн ахиц', d: 'Сурагчид ахицын кодоо илгээж, багш ангийнхаа ахицыг нэг хүснэгтээс харна. Бүртгэл, нууц үг шаардлагагүй.' },
  { t: 'Багшид дэмжлэг', d: 'Хичээлийг хэрхэн заах, хаанаас эхлэх талаар багш нартай хамтран төлөвлөнө.' },
  { t: 'Монгол хэлээр', d: 'Англи нэр томьёог хажууд нь бичсэн тул сурагчид аажмаар цээжилнэ.' },
]

const STEPS = [
  { t: 'Хүсэлт илгээх', d: 'Доорх маягтаар сургууль, сурагчдын тоо, компьютерийн боломжоо бичнэ үү.' },
  { t: 'Хөтөлбөрөө сонгох', d: 'Багш нарын хуудаснаас долоо хоног бүрийн бэлэн төлөвлөгөө сонгоно. Ихэвчлэн HTML эсвэл Python-оос эхэлдэг.' },
  { t: 'Хичээллэж эхлэх', d: 'Бид багштай тогтмол холбоотой байж, санал хүсэлтийг нь хөтөлбөрт тусгана.' },
]

export default function SchoolsPage() {
  const available = courses.filter((c) => c.lessons.length)
  return (
    <div className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <header className="max-w-3xl">
        <h1 className="text-display">
          Сургуулиудад.
          <span className="block text-faint">Програмчлалыг ангидаа.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          Програмчлалын багш, компьютер, монгол хэл дээрх хөтөлбөр хүрэлцээгүй сургууль олон. Bytecode-ийн хөтөлбөрийг сургуульдаа
          үнэ төлбөргүй ашиглаарай.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#join" className="btn-primary">
            Сургуулиа бүртгүүлэх
          </Link>
          <Link href="/teachers" className="btn-ghost">
            Багш нарт
          </Link>
        </div>
      </header>

      <section aria-labelledby="partners" className="mt-20 border-t border-hairline pt-12">
        <h2 id="partners" className="text-h2">Одоо хамтран ажилладаг</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {PARTNER_SCHOOLS.map((s) => (
            <li key={s.nameMn} className="rounded-card border border-hairline bg-surface p-5">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-leaf-soft">Хөтөлбөр ашигладаг</p>
              <p className="mt-3 font-medium text-fg">{s.nameMn}</p>
              <p className="mt-1 text-small text-muted">{s.placeMn}</p>
            </li>
          ))}
          <li className="rounded-card border border-hairline bg-surface p-5">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-sun-soft">Долоо хоног бүр заадаг</p>
            <p className="mt-3 font-medium text-fg">{CLASSROOM.schoolMn}</p>
            <p className="mt-1 text-small text-muted">
              {CLASSROOM.cityMn} · {CLASSROOM.weeklyStudents} сурагч
            </p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="offer" className="mt-20 border-t border-hairline pt-12">
        <h2 id="offer" className="text-h2">Сургуульд юу өгөх вэ</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {OFFER.map((o) => (
            <li key={o.t} className="rounded-card border border-hairline bg-surface p-5">
              <p className="font-medium text-fg">{o.t}</p>
              <p className="mt-2 text-small text-muted">{o.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="courses" className="mt-20 border-t border-hairline pt-12">
        <h2 id="courses" className="text-h2">Одоо бэлэн хичээлүүд</h2>
        <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
          {available.map((c) => (
            <li key={c.slug} className="flex items-center justify-between gap-4 py-4">
              <Link href={`/courses/${c.slug}`} className="font-medium text-fg hover:underline">
                {c.name}
              </Link>
              <span className="text-small text-muted">
                {c.lessons.length} хичээл · {c.summary}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="steps" className="mt-20 border-t border-hairline pt-12">
        <h2 id="steps" className="text-h2">Хэрхэн эхлэх вэ</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-card border border-hairline bg-surface p-5">
              <span className="eyebrow-number">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-3 font-medium text-fg">{s.t}</p>
              <p className="mt-2 text-small text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="join" aria-labelledby="join-title" className="mt-20 scroll-mt-24 border-t border-hairline pt-12">
        <h2 id="join-title" className="text-h2">Сургуулиа бүртгүүлэх</h2>
        <p className="mt-3 max-w-2xl text-muted">Үнэ төлбөргүй. Маягтыг бөглөсний дараа бид имэйлээр холбогдож, эхлэхэд тусална.</p>
        <div className="mt-8 max-w-3xl">
          <SchoolJoinForm />
        </div>
      </section>
    </div>
  )
}
