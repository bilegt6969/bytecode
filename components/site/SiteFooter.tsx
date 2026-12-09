import Link from 'next/link'
import { Logo } from '@/components/brand/Logo'
import { courses } from '@/lib/curriculum'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-night grain relative mt-24 overflow-hidden bg-night text-night-text">
      <div className="relative mx-auto max-w-page px-4 pb-10 pt-20 sm:px-6">
        <p className="max-w-3xl text-h1 text-paper">
          Боловсрол ашигтай байхын өмнө.
          <span className="block text-night-text">Оюутнууд бүхнээс өмнө.</span>
        </p>

        <div className="mt-16 grid gap-10 border-t border-night-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="paper" />
            <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed">
              Програмчлалыг монгол хэлээр, үнэ төлбөргүй заадаг нээлттэй боловсролын санаачилга. 2023 оноос.
            </p>
          </div>

          <nav aria-label="Хичээлүүд">
            <h2 className="text-[0.95rem] font-medium text-paper">Хичээлүүд</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link href={`/courses/${c.slug}`} className="hover:text-paper">
                    {c.name}
                    {c.lessons.length === 0 && <span className="ml-2 text-[0.8rem] opacity-70">удахгүй</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Bytecode">
            <h2 className="text-[0.95rem] font-medium text-paper">Bytecode</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li><Link href="/about-us" className="hover:text-paper">Бидний тухай</Link></li>
              <li><Link href="/contact-us" className="hover:text-paper">Холбоо барих</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.95rem] font-medium text-paper">Манай гэр бүл</h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed">
              IELTS, SAT-ийн бэлтгэл{' '}
              <a href="https://moriprep.xyz" className="text-paper underline decoration-night-line underline-offset-4 hover:decoration-paper">
                MoriPrep
              </a>{' '}
              дээр.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 text-[0.85rem] sm:flex-row">
          <p>© 2023–{year} Bytecode</p>
          <p>Монголдоо хайртайгаар бүтээв.</p>
        </div>
      </div>
    </footer>
  )
}
