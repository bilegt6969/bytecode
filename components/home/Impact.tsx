import Link from 'next/link'
import { CLASSROOM, METRIC_DEFINITIONS, PARTNER_SCHOOLS, REACH } from '@/lib/site/facts'

// What Bytecode has already done. Figures come from lib/site/facts.ts so every page agrees;
// the live lesson count is computed from the curriculum files.

const SCHOOLS = PARTNER_SCHOOLS.map((s) => ({ name: s.nameMn, place: s.placeMn.replace(/^[^,]+, /, '') }))

export function Impact({ lessonCount, courseNames }: { lessonCount: number; courseNames: string[] }) {
  const facts = METRIC_DEFINITIONS.map((m) => ({ value: m.value, label: m.labelMn }))

  const timeline: { when: string; title: string; body: React.ReactNode }[] = [
    {
      when: '2023',
      title: 'Bytecode үүсэв',
      body: 'Програмчлалын сайн эх сурвалж ихэвчлэн англи хэл дээр байдаг. Англи хэл сурч байгаа хүүхдэд энэ нь нэмэлт саад болдог тул монгол хэл дээрх үнэгүй сургалтын платформ бүтээж эхэлсэн.',
    },
    {
      when: 'Хөтөлбөр',
      title: 'Монгол хэл дээрх хичээлүүд',
      body: `${REACH.languages.join(', ')} гэсэн ${REACH.courses} хичээлд ${REACH.chapters} бүлэг бичиж, ${REACH.users} хэрэглэгчид хүрсэн. Одоо тэдгээрийг шинэ, шалгагдсан бүтэц рүү шилжүүлж байна: ${courseNames.join(', ')}-ийн ${lessonCount} хичээл шинэ сайтад нээлттэй.`,
    },
    {
      when: 'Улаанбаатар',
      title: 'Эхлэл сургууль дахь анги',
      body: `Долоо хоног бүр ${CLASSROOM.weeklyStudents} сурагчид сайн дурын, үнэ төлбөргүй кодын хичээл заадаг. Вэбсайтын хичээл бодит ангид ингэж хэрэглэгддэг.`,
    },
    {
      when: 'Хэнтий аймаг',
      title: 'Улсын сургуулийн хөтөлбөрт',
      body: (
        <ul className="space-y-1">
          {SCHOOLS.map((s) => (
            <li key={s.name}>
              {s.name}
              <span className="text-faint"> · {s.place}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      when: '2026',
      title: 'Bytecode Ultra эхэлсэн',
      body: 'Сайтыг шинээр бүтээж, хичээлийн агуулгыг шалгагдсан бүтэцтэй болгосон. Дараагийн зорилго нь хичээлийн цуглуулгаас бүрэн сургалтын орчин болох.',
    },
  ]

  return (
    <div className="mx-auto max-w-page">
      <dl className="grid gap-px overflow-hidden rounded-panel border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end gap-2 bg-surface p-6">
            <dt className="text-small text-muted">{f.label}</dt>
            <dd className="font-mono text-[2.25rem] font-medium leading-none tracking-[-0.04em] text-fg">{f.value}</dd>
          </div>
        ))}
      </dl>

      <ol className="mx-auto mt-16 max-w-[52rem]">
        {timeline.map((t) => (
          <li key={t.title} className="grid gap-2 border-t border-hairline py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <p className="font-mono text-small tracking-[0.02em] text-faint">{t.when}</p>
            <div>
              <h3 className="text-h3">{t.title}</h3>
              <div className="mt-2 text-body text-muted">{t.body}</div>
            </div>
          </li>
        ))}
      </ol>

      <div lang="en" className="mx-auto mt-10 max-w-[52rem] rounded-card border border-hairline bg-surface p-6">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-faint">In English</p>
        <p className="mt-3 text-body text-muted">
          Bytecode is a youth-founded initiative making programming education accessible in Mongolian. Founded in 2023 to remove
          the English-language barrier, it has written a free Mongolian-language curriculum of 6 courses and 120+ chapters that
          has reached 3,000–4,000 users. It runs free weekly volunteer coding classes for 24–40 students at Ekhlel School in
          Ulaanbaatar, and its curriculum is used in two public schools in Khentii Province. Its next
          stage, Bytecode Ultra, aims to grow it into an open learning platform with interactive exercises, progress tracking,
          tools for schools, and research on how Mongolian students learn to code.{' '}
          <Link href="/en" className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
            Read more in English
          </Link>
        </p>
      </div>
    </div>
  )
}
