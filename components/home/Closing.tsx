import Link from 'next/link'
import { CubeMark } from '@/components/brand/Logo'

export function Closing({ href, minutes }: { href: string; minutes: number }) {
  const words = Array.from({ length: 6 })
  return (
    <section aria-labelledby="closing-title" className="overflow-hidden pt-32 sm:pt-40">
      <div className="px-4 text-center">
        <h2 id="closing-title" className="text-title">
          Эхний хичээл ≈ {minutes} минут.
          <span className="block text-faint">Одоо эхэлье.</span>
        </h2>
        <Link href={href} className="btn-primary mt-8">
          Хичээлээ эхлүүлэх
        </Link>
      </div>

      <div aria-hidden="true" className="mt-24 select-none [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center">
              {words.map((_, i) => (
                <span key={i} className="flex items-center">
                  <span className="whitespace-nowrap px-[0.18em] text-[clamp(4.5rem,15vw,12rem)] font-semibold leading-[1.1] tracking-[-0.06em] text-fg">
                    Кодлоё
                  </span>
                  <CubeMark className="mx-[2vw] h-[clamp(2.5rem,7vw,5.5rem)] w-[clamp(2.5rem,7vw,5.5rem)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
