import Link from 'next/link'
import type { PathColor } from '@/lib/curriculum'
import { pathClasses } from '@/lib/path-colors'

type Term = { mn: string; en: string; href: string; color: PathColor }

/** Every pair below comes from a real lesson title, e.g. "CSS Сонгогч /Selector/". */
export function Glossary({ terms }: { terms: Term[] }) {
  return (
    <section aria-labelledby="glossary-title" className="mx-auto max-w-page px-4 pt-28 sm:px-6 sm:pt-36">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="glossary-title" className="text-h1">
            Тайлбар нь монголоор.
            <span className="block text-graphite">Нэр томьёо нь англиар.</span>
          </h2>
          <p className="mt-5 max-w-md text-body-lg text-graphite">
            Програмчлалын нэр томьёо дэлхий даяар англи хэл дээр байдаг. Бид ойлголт бүрийг монголоор тайлбарлаж, англи нэрийг нь
            хажууд нь үлдээдэг. Ингэснээр англи эх сурвалж уншихад ч бэлэн болно.
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-3 gap-y-3" aria-label="Хичээлүүдийн нэр томьёо">
          {terms.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="group inline-flex items-baseline gap-2.5 rounded-full border border-line bg-white py-2 pl-3.5 pr-4 transition-colors hover:border-ink/30"
              >
                <span className={`h-2 w-2 shrink-0 translate-y-[-2px] rounded-full ${pathClasses[t.color].dot}`} aria-hidden="true" />
                <span className="text-[1.15rem] font-medium tracking-[-0.01em]">{t.mn}</span>
                <span lang="en" className="font-mono text-[0.85rem] text-graphite">
                  {t.en}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
