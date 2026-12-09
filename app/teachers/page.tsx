import type { Metadata } from 'next'
import Link from 'next/link'
import { courses, lessonHref } from '@/lib/curriculum'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Багш нарт',
  description:
    'Bytecode-ийн хичээлээр ангидаа програмчлал заах: долоо хоног бүрийн төлөвлөгөө, сурагчдын ахицыг харах хэрэгсэл, интернэтгүй ангид ашиглах арга. Үнэ төлбөргүй.',
  path: '/teachers',
})

const STEPS = [
  {
    t: 'Төлөвлөгөөгөө сонгох',
    d: 'Доорх хөтөлбөрөөс ангийнхаа түвшинд тохирохыг сонгоно. Нэг хичээлийг хоёр цагт (2 × 40 минут) заахаар тооцсон.',
  },
  {
    t: 'Хичээлээ татах',
    d: 'Хичээлийн хуудасны “Офлайнд татах” товчоор компьютер бүрт нэг удаа татвал интернэт тасарсан ч хичээл нээгдэнэ.',
  },
  {
    t: 'Ахицыг цуглуулах',
    d: 'Сурагч “Миний ахиц” хуудаснаас кодоо хуулж илгээнэ. Та кодуудыг ангийн хуудсанд буулгаж, хэн хаана явааг харна.',
  },
]

export default function TeachersPage() {
  const available = courses.filter((c) => c.lessons.length)
  return (
    <div className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <header className="max-w-3xl">
        <h1 className="text-display">
          Багш нарт.
          <span className="block text-faint">Бэлэн хөтөлбөр, бүртгэлгүй.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          Програмчлалын багш биш ч гэсэн заах боломжтой. Хичээл бүр тайлбар, ажиллуулж болох жишээтэй. Сурагчид бүртгүүлэх шаардлагагүй.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/teachers/class" className="btn-primary">
            Ангийн ахиц харах
          </Link>
          <Link href="/schools#join" className="btn-ghost">
            Сургуулиа бүртгүүлэх
          </Link>
        </div>
      </header>

      <section aria-labelledby="how" className="mt-20 border-t border-hairline pt-12">
        <h2 id="how" className="text-h2">Ангидаа хэрхэн ашиглах вэ</h2>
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

      <section aria-labelledby="plans" className="mt-20 border-t border-hairline pt-12">
        <h2 id="plans" className="text-h2">Долоо хоног бүрийн төлөвлөгөө</h2>
        <p className="mt-3 max-w-2xl text-muted">
          7–8-р ангид HTML, CSS-ээс, 9-р ангиас дээш Python-оос эхлэхийг зөвлөж байна. Олимпиадад бэлтгэж буй сурагчид Python-ы дараа C++ үзнэ.
          Хөтөчийн “Хэвлэх” товчоор төлөвлөгөөг хэвлэж болно.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {available.map((c) => (
            <details key={c.slug} className="group rounded-card border border-hairline bg-surface p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-baseline justify-between gap-4">
                <span className="text-h3">{c.name}</span>
                <span className="text-small text-muted">
                  {c.lessons.length} долоо хоног · {c.lessons.length * 2} цаг
                </span>
              </summary>
              <table className="mt-5 w-full text-left text-small">
                <thead className="text-faint">
                  <tr>
                    <th scope="col" className="w-16 pb-2 font-normal">
                      7 хоног
                    </th>
                    <th scope="col" className="pb-2 font-normal">
                      Сэдэв
                    </th>
                    <th scope="col" className="pb-2 text-right font-normal">
                      Жишээ
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.lessons.map((l) => (
                    <tr key={l.slug} className="border-t border-hairline">
                      <td className="py-2 font-mono text-faint">{l.number}</td>
                      <td className="py-2">
                        <Link href={lessonHref(l)} className="text-fg hover:underline">
                          {l.title}
                        </Link>
                      </td>
                      <td className="py-2 text-right text-muted">{l.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="offline" className="mt-20 border-t border-hairline pt-12">
        <h2 id="offline" className="text-h2">Интернэт муу ангид</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          <li className="rounded-card border border-hairline bg-surface p-5">
            <p className="font-medium text-fg">Нэг удаа татаад ашиглах</p>
            <p className="mt-2 text-small text-muted">
              <Link href="/courses" className="text-fg underline decoration-edge underline-offset-4">
                Хичээлүүд
              </Link>{' '}
              хуудаснаас бүх хичээлийг нэг дор татна. Дараа нь интернэтгүй ч нээгдэнэ. Утсан дээр “Нүүр дэлгэцэнд нэмэх”-ээр апп болгон суулгаж болно.
            </p>
          </li>
          <li className="rounded-card border border-hairline bg-surface p-5">
            <p className="font-medium text-fg">Хэвлэж тараах</p>
            <p className="mt-2 text-small text-muted">Хичээлийн хуудсыг хөтөчөөр хэвлэхэд цэс, товчгүй цэвэр хуудас гарна. Компьютер хүрэлцэхгүй үед дасгалыг цаасан дээр хийлгэж болно.</p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="privacy" className="mt-20 border-t border-hairline pt-12">
        <h2 id="privacy" className="text-h2">Сурагчдын мэдээлэл</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Bytecode сурагчдын нэр, ахицыг сервертээ хадгалдаггүй. Ахицын код зөвхөн сурагчийн өөрийн бичсэн нэр, дуусгасан хичээлийг агуулна. Ангийн
          жагсаалт зөвхөн таны хөтөчид хадгалагдана.{' '}
          <Link href="/privacy" className="text-fg underline decoration-edge underline-offset-4">
            Нууцлалын бодлого
          </Link>
        </p>
      </section>
    </div>
  )
}
