import Link from 'next/link'
import { Logo } from '@/components/brand/Logo'
import { courses } from '@/lib/curriculum'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-hairline bg-canvas text-muted">
      <div className="mx-auto grid max-w-page gap-10 px-4 pb-10 pt-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[19rem] text-small">
            Боловсрол ашигтай байхын өмнө. Оюутнууд бүхнээс өмнө. Програмчлалыг монгол хэлээр, 2023 оноос.
          </p>
        </div>

        <nav aria-label="Хичээлүүд">
          <h2 className="text-small font-medium text-fg">Хичээлүүд</h2>
          <ul className="mt-4 space-y-2.5 text-small">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className="transition-colors duration-200 hover:text-fg">
                  {c.name}
                  {c.lessons.length === 0 && <span className="ml-2 text-faint">удахгүй</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Bytecode">
          <h2 className="text-small font-medium text-fg">Bytecode</h2>
          <ul className="mt-4 space-y-2.5 text-small">
            <li><Link href="/about-us" className="transition-colors duration-200 hover:text-fg">Бидний тухай</Link></li>
            <li><Link href="/contact-us" className="transition-colors duration-200 hover:text-fg">Холбоо барих</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-small font-medium text-fg">Манай гэр бүл</h2>
          <p className="mt-4 text-small">
            IELTS, SAT-ийн бэлтгэл{' '}
            <a href="https://moriprep.xyz" className="text-fg underline decoration-edge underline-offset-4 transition-colors hover:decoration-fg">
              MoriPrep
            </a>{' '}
            дээр.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-page px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-1 border-t border-hairline py-6 text-[0.8125rem] text-faint sm:flex-row">
          <p>© 2023–{year} Bytecode</p>
          <p>Монголдоо хайртайгаар бүтээв.</p>
        </div>
      </div>
    </footer>
  )
}
