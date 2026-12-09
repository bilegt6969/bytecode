import Link from 'next/link'
import { Scribble } from '@/components/brand/Scribble'
import { Playground } from './Playground'

export function Hero({ lessonCount, firstLessonHref }: { lessonCount: number; firstLessonHref: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pt-28">
      <div className="mx-auto max-w-4xl text-center">
        <h1 id="hero-title" className="animate-rise text-hero">
          Код бичиж сур.
          <span className="block text-faint">Эх хэлээрээ.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-[32rem] animate-rise text-lead text-muted [animation-delay:60ms]">
          HTML, CSS, JavaScript-ийн {lessonCount} хичээл монгол хэлээр. Үнэ төлбөргүй, бүртгэлгүй.
        </p>
        <div className="mt-9 flex animate-rise flex-col items-center justify-center gap-3 [animation-delay:110ms] sm:flex-row">
          <Link href={firstLessonHref} className="btn-primary w-full sm:w-auto">
            HTML-ээс эхлэх
          </Link>
          <Link href="#curriculum" className="btn-ghost w-full sm:w-auto">
            Хөтөлбөр үзэх
          </Link>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-[60rem] animate-rise [animation-delay:180ms] sm:mt-20">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute -inset-x-24 -inset-y-16" />

        <p className="relative mb-3 font-hand text-[1.5rem] leading-none text-muted xl:hidden">
          Кодыг өөрчилж үзээрэй
        </p>
        <div aria-hidden="true" className="pointer-events-none absolute -left-6 top-16 hidden w-44 -translate-x-full xl:block">
          <p className="font-hand text-[1.6rem] leading-[1.05] text-muted">энд бичиж үзээрэй</p>
          <Scribble name="arrowLeft" className="ml-20 mt-1 h-8 w-24 -scale-x-100 text-faint" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -right-4 bottom-16 hidden w-40 translate-x-full xl:block">
          <Scribble name="arrowDownLeft" className="-ml-2 mb-1 h-12 w-16 -scale-y-100 text-faint" />
          <p className="font-hand text-[1.6rem] leading-[1.05] text-muted">хөтөч үүнийг шууд харуулна</p>
        </div>

        <div className="relative">
          <Playground />
        </div>
      </div>
    </section>
  )
}
