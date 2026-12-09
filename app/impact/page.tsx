import type { Metadata } from 'next'
import Link from 'next/link'
import { stats } from '@/lib/curriculum'
import { CLASSROOM, FOUNDED, METRIC_DEFINITIONS, PARTNER_SCHOOLS } from '@/lib/site/facts'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Нөлөө',
  description: 'Bytecode-ийн хүрсэн үр дүн, тоо бүрийг хэрхэн тоолдог тухай.',
  path: '/impact',
})

const FUNNEL = [
  { mn: 'Сайтад зочилсон', note: 'Хуудас нээсэн хүн бүр. Хамгийн том, хамгийн сул тоо.' },
  { mn: 'Хичээл ашигласан', note: 'Хичээл уншиж, код бичиж үзсэн хүн.' },
  { mn: 'Тогтмол суралцсан', note: 'Олон удаа эргэж ирж, хэд хэдэн хичээл үзсэн хүн.' },
  { mn: 'Хичээл дүүргэсэн', note: 'Нэг хичээлийн бүх бүлгийг дуусгасан хүн.' },
  { mn: 'Мэдлэг нь ахисан', note: 'Өмнөх ба дараах үнэлгээгээр ахиц нь харагдсан хүн.' },
]

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <header className="max-w-3xl">
        <p className="eyebrow-number">{FOUNDED.year} — одоо</p>
        <h1 className="mt-4 text-display">
          Нөлөө.
          <span className="block text-faint">Тоо бүр тайлбартай.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          Боловсролын төсөлд итгэл үзүүлэх хамгийн сайн арга бол тоогоо хэрхэн гаргасныг ил тод хэлэх. Доорх тоо бүрийн утга, эх
          сурвалжийг бичив.
        </p>
      </header>

      <section aria-labelledby="numbers" className="mt-16">
        <h2 id="numbers" className="sr-only">Гол тоонууд</h2>
        <dl className="grid gap-px overflow-hidden rounded-panel border border-hairline bg-hairline md:grid-cols-2">
          {METRIC_DEFINITIONS.map((m) => (
            <div key={m.labelMn} className="bg-surface p-6 sm:p-8">
              <dt className="sr-only">{m.labelMn}</dt>
              <dd>
                <p className="font-mono text-[2.5rem] font-medium leading-none tracking-[-0.04em] text-fg">{m.value}</p>
                <p className="mt-2 text-h3">{m.labelMn}</p>
                <p className="mt-3 text-body text-muted">{m.defMn}</p>
                <p className="mt-4 text-small text-faint">Эх сурвалж: {m.sourceMn}</p>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-small text-faint">
          Шинэ сайт дээр одоогоор {stats.lessons} хичээл нээлттэй. Энэ тоо хичээлийн файлаас автоматаар тоологддог.
        </p>
      </section>

      <section aria-labelledby="where" className="mt-24 grid gap-10 border-t border-hairline pt-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 id="where" className="text-h2">Хаана заадаг вэ</h2>
          <p className="mt-4 max-w-md text-body text-muted">Вэбсайтаас гадна бодит анги, улсын сургуульд.</p>
        </div>
        <ul className="divide-y divide-hairline border-y border-hairline">
          <li className="py-5">
            <p className="text-h3">{CLASSROOM.schoolMn}</p>
            <p className="mt-1 text-muted">
              {CLASSROOM.cityMn} · долоо хоног бүр {CLASSROOM.weeklyStudents} сурагч · үнэ төлбөргүй, сайн дурын
            </p>
          </li>
          {PARTNER_SCHOOLS.map((s) => (
            <li key={s.nameMn} className="py-5">
              <p className="text-h3">{s.nameMn}</p>
              <p className="mt-1 text-muted">{s.placeMn} · хөтөлбөрийг хичээлдээ ашигладаг</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="counting" className="mt-24 grid gap-10 border-t border-hairline pt-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 id="counting" className="text-h2">Бид хэрхэн тоолдог вэ</h2>
          <p className="mt-4 max-w-md text-body text-muted">
            Эдгээр нь өөр өөр тоо. Бид тэдгээрийг нэг том тоо болгон нийлүүлдэггүй. Bytecode Ultra-ийн зорилго бол доод шатуудыг
            хэмждэг болох.
          </p>
        </div>
        <ol className="space-y-3">
          {FUNNEL.map((f, i) => (
            <li key={f.mn} className="flex gap-4 rounded-card border border-hairline bg-surface p-4" style={{ marginLeft: `${i * 4}%` }}>
              <span className="font-mono text-small text-faint">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-medium text-fg">{f.mn}</span>
                <span className="mt-0.5 block text-small text-muted">{f.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="principles" className="mt-24 border-t border-hairline pt-12">
        <h2 id="principles" className="text-h2">Бидний баримталдаг зарчим</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ['Тоо бүр тайлбартай', 'Тоо гаргахдаа юуг, хэрхэн тоолсноо хамт бичнэ.'],
            ['Хийгдээгүйг хийгдсэн гэхгүй', 'Төлөвлөгөөг үргэлж “төлөвлөсөн” гэж тэмдэглэнэ.'],
            ['Хүүхдийн мэдээллийг хамгаална', 'Судалгаа хийхдээ эцэг эх, сургуулийн зөвшөөрөл авна.'],
          ].map(([t, d]) => (
            <li key={t} className="rounded-card border border-hairline bg-surface p-5">
              <p className="font-medium text-fg">{t}</p>
              <p className="mt-2 text-small text-muted">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-body text-muted">
          Дараагийн алхам:{' '}
          <Link href="/#ultra" className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
            Bytecode Ultra төлөвлөгөө
          </Link>
          . English:{' '}
          <Link href="/en" className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
            About Bytecode
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
