import type { Metadata } from 'next'
import Link from 'next/link'
import { stats } from '@/lib/curriculum'
import { CLASSROOM, FOUNDED, FOUNDER, METRIC_DEFINITIONS, PARTNER_SCHOOLS, REACH } from '@/lib/site/facts'

export const metadata: Metadata = {
  title: 'About Bytecode (English)',
  description:
    'Bytecode is a youth-founded initiative making programming education accessible in Mongolian: a free curriculum, weekly classes and public-school partnerships.',
  alternates: { languages: { mn: '/' } },
}

const TIMELINE = [
  {
    when: String(FOUNDED.year),
    title: 'Founded',
    body: 'Most good programming material is in English. For Mongolian students still learning English, that doubles the difficulty. Bytecode started as a free Mongolian-language platform to remove that barrier.',
  },
  {
    when: 'Curriculum',
    title: `${REACH.courses} courses, ${REACH.chapters} chapters`,
    body: `${REACH.languages.join(', ')}, written in Mongolian with English technical terms alongside, so students can later read English documentation. The platform has reached ${REACH.users} users.`,
  },
  {
    when: CLASSROOM.cityEn,
    title: `Weekly classes at ${CLASSROOM.schoolEn}`,
    body: `Free, volunteer-led coding classes every week for ${CLASSROOM.weeklyStudents} students, using the Bytecode lessons in a real classroom.`,
  },
  {
    when: 'Khentii Province',
    title: 'Public-school partnerships',
    body: `The curriculum is used in ${PARTNER_SCHOOLS.length} public schools in rural Khentii: ${PARTNER_SCHOOLS.map((s) => `${s.nameEn} (${s.placeEn})`).join(' and ')}.`,
  },
  {
    when: '2026',
    title: 'Bytecode Ultra',
    body: `The platform was rebuilt with a validated content model, automated tests and in-browser live code editing. ${stats.lessons} lessons have been migrated so far.`,
  },
]

const NEXT = [
  { area: 'Student platform', items: 'Auto-checked exercises, a student dashboard, spaced review of core concepts, offline lessons, portfolios.' },
  { area: 'Schools', items: 'Teacher accounts and class management, progress reports, pre- and post-assessments.' },
  {
    area: 'Research',
    items: 'A small learning-sciences lab studying how Mongolian students learn to program, with consent from parents and schools, and an annual public report.',
  },
]

export default function EnglishPage() {
  return (
    <div lang="en" className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <header className="max-w-3xl">
        <p className="font-mono text-small uppercase tracking-[0.12em] text-faint">About Bytecode · English</p>
        <h1 className="mt-4 text-display">
          Learn to code.
          <span className="block text-faint">In your own language.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-muted">
          Bytecode is a youth-founded initiative making programming education accessible in Mongolian. It publishes a free
          Mongolian-language curriculum, teaches weekly classes, and works with public schools. The rest of this site is in
          Mongolian; this page summarises it.
        </p>
      </header>

      <dl className="mt-16 grid gap-px overflow-hidden rounded-panel border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {METRIC_DEFINITIONS.map((m) => (
          <div key={m.labelEn} className="flex flex-col-reverse justify-end gap-2 bg-surface p-6">
            <dt className="text-small text-muted">
              {m.labelEn}
              <span className="mt-2 block text-[0.8125rem] text-faint">{m.defEn}</span>
            </dt>
            <dd className="font-mono text-[2.25rem] font-medium leading-none tracking-[-0.04em] text-fg">{m.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="story" className="mt-24">
        <h2 id="story" className="text-title">What we have done</h2>
        <ol className="mt-10 max-w-[52rem]">
          {TIMELINE.map((t) => (
            <li key={t.title} className="grid gap-2 border-t border-hairline py-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <p className="font-mono text-small text-faint">{t.when}</p>
              <div>
                <h3 className="text-h3">{t.title}</h3>
                <p className="mt-2 text-body text-muted">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="next" className="mt-20">
        <h2 id="next" className="text-title">What comes next</h2>
        <p className="mt-4 max-w-2xl text-body text-muted">
          Bytecode Ultra aims to turn a collection of lessons into a complete learning environment grounded in learning research:
          retrieval practice, spaced review, worked examples and immediate feedback. These are plans; the home page marks each item
          as done, in progress or planned.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {NEXT.map((n) => (
            <li key={n.area} className="rounded-card border border-hairline bg-surface p-5">
              <p className="font-medium text-fg">{n.area}</p>
              <p className="mt-2 text-small text-muted">{n.items}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="principles" className="mt-20 grid gap-8 border-t border-hairline pt-12 md:grid-cols-2">
        <div>
          <h2 id="principles" className="text-h2">Principles</h2>
          <ul className="mt-5 space-y-3 text-body text-muted">
            <li>Free, with no account needed to learn.</li>
            <li>Every number is defined and sourced; plans are never shown as finished work.</li>
            <li>Students write and run code, not only read about it.</li>
            <li>Children&apos;s data is protected; any research needs parent and school consent.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-h2">People</h2>
          <p className="mt-5 text-body text-muted">
            {FOUNDER.name}, {FOUNDER.roleEn}. Bytecode is run by young volunteers in Mongolia.
          </p>
          <p className="mt-6 flex flex-wrap gap-3">
            <Link href="/impact" className="btn-ghost">How we count (MN)</Link>
            <Link href="/contact-us" className="btn-ghost">Contact</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
