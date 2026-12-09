import Link from 'next/link'
import { Scribble } from '@/components/brand/Scribble'
import { Sticker } from '@/components/brand/Sticker'

/**
 * Spectrum ring built from the learning-path colors (HeyOrbi-style burst of color,
 * Bytecode palette). Purely decorative.
 */
function SpectrumRing() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute left-1/2 top-[38%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 opacity-90 blur-2xl sm:w-[115%]"
        style={{
          background:
            'conic-gradient(from 210deg, #F2B705, #F0453A, #E6408F, #8B5CF6, #0EA5E9, #1FA855, #F2B705)',
          maskImage: 'radial-gradient(closest-side, transparent 64%, #000 70%, #000 80%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(closest-side, transparent 64%, #000 70%, #000 80%, transparent 92%)',
        }}
      />
    </div>
  )
}

function Note({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-hand text-[1.55rem] font-medium leading-[1.1] ${className}`}>{children}</p>
}

/* Margin notes sit over the bright ring, so they get paper ink and a night halo. */
const MARGIN = 'text-paper [text-shadow:0_0_14px_#160F2A,0_0_4px_#160F2A]'
const MARGIN_MARK = 'text-paper drop-shadow-[0_0_6px_#160F2A]'

/** A real HTML snippet, annotated by hand the way a teacher would. */
function AnnotatedExample() {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-[52rem] text-left sm:mt-20">
      {/* Desktop annotations sit in the margins. */}
      <div className="pointer-events-none absolute -left-4 top-10 hidden w-44 -translate-x-full xl:block">
        <Note className={`${MARGIN} animate-fade-in opacity-0 [animation-delay:700ms]`}>энэ бол гарчиг</Note>
        <Scribble name="arrowLeft" draw delay={500} className={`ml-16 mt-1 h-8 w-24 -scale-x-100 ${MARGIN_MARK}`} />
      </div>
      <div className="pointer-events-none absolute -left-4 top-[6.4rem] hidden w-44 -translate-x-full xl:block">
        <Scribble name="arrowLeft" draw delay={900} className={`ml-16 mb-1 h-8 w-24 -scale-x-100 ${MARGIN_MARK}`} />
        <Note className={`${MARGIN} animate-fade-in opacity-0 [animation-delay:1100ms]`}>энэ бол догол мөр</Note>
      </div>
      <div className="pointer-events-none absolute -right-3 bottom-10 hidden w-40 translate-x-full xl:block">
        <Scribble name="arrowDownLeft" draw delay={1300} className={`-ml-4 mb-1 h-14 w-20 -scale-y-100 ${MARGIN_MARK}`} />
        <Note className={`${MARGIN} animate-fade-in opacity-0 [animation-delay:1500ms]`}>хөтөч үүнийг ингэж харуулна</Note>
      </div>

      <div className="grid overflow-hidden rounded-card border border-night-line bg-night-soft shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] md:grid-cols-[1.15fr_1fr]">
        <div className="border-b border-night-line md:border-b-0 md:border-r">
          <div className="flex items-center gap-2 border-b border-night-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            <span className="h-2.5 w-2.5 rounded-full bg-sun" />
            <span className="h-2.5 w-2.5 rounded-full bg-leaf" />
            <span className="ml-3 font-mono text-[0.8rem] text-night-text">index.html</span>
          </div>
          <pre className="overflow-x-auto px-5 py-6 font-mono text-[0.92rem] leading-[2.1] text-paper sm:text-[1rem]">
            <code>
              <span className="text-night-text">&lt;</span>
              <span className="text-sun">h1</span>
              <span className="text-night-text">&gt;</span>Сайн уу, Монгол!<span className="text-night-text">&lt;/</span>
              <span className="text-sun">h1</span>
              <span className="text-night-text">&gt;</span>
              {'\n'}
              <span className="text-night-text">&lt;</span>
              <span className="text-sky">p</span>
              <span className="text-night-text">&gt;</span>Миний анхны вэб хуудас.<span className="text-night-text">&lt;/</span>
              <span className="text-sky">p</span>
              <span className="text-night-text">&gt;</span>
            </code>
          </pre>
        </div>
        <div className="bg-paper px-6 py-7 text-ink">
          <p className="font-mono text-[0.75rem] text-graphite">Үр дүн</p>
          <p className="mt-3 text-[2rem] font-bold leading-tight tracking-[-0.02em]" style={{ fontFamily: 'Times New Roman, serif' }}>
            Сайн уу, Монгол!
          </p>
          <p className="mt-2 text-[1rem]" style={{ fontFamily: 'Times New Roman, serif' }}>
            Миний анхны вэб хуудас.
          </p>
        </div>
      </div>

      {/* Mobile: the same notes, in reading order under the example. */}
      <ol className="mt-5 space-y-1 xl:hidden">
        <li><Note className="text-sun">1. &lt;h1&gt; бол гарчиг</Note></li>
        <li><Note className="text-sun">2. &lt;p&gt; бол догол мөр</Note></li>
        <li><Note className="text-sun">3. баруун талд нь хөтөч ингэж харуулна</Note></li>
      </ol>
    </div>
  )
}

export function Hero({ lessonCount, firstLessonHref }: { lessonCount: number; firstLessonHref: string }) {
  return (
    <section aria-labelledby="hero-title" className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="on-night grain relative overflow-hidden rounded-frame bg-night px-5 pb-16 pt-20 text-center sm:px-10 sm:pb-24 sm:pt-28">
        <SpectrumRing />
        <div className="relative">
          <div className="mb-8 flex justify-center gap-3" aria-hidden="true">
            <Sticker color="sun" tilt={-6}>&lt;/&gt;</Sticker>
            <Sticker color="leaf" tilt={4}>{'{ }'}</Sticker>
            <Sticker color="violet" tilt={-3}>=&gt;</Sticker>
          </div>
          <h1 id="hero-title" className="mx-auto max-w-[14ch] text-display-xl text-paper">
            Ирээдүйг хамтдаа <span className="text-night-text">гэрэлтүүлье.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[34rem] text-body-lg text-night-text sm:text-[1.25rem]">
            Програмчлалыг эх хэлээрээ, эхнээс нь сур. HTML, CSS, JavaScript-ийн {lessonCount} хичээл үнэ төлбөргүй.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={firstLessonHref}
              className="w-full rounded-full bg-paper px-6 py-3.5 font-medium text-ink transition-transform active:scale-[0.98] sm:w-auto"
            >
              HTML-ээс эхлэх
            </Link>
            <Link href="/courses" className="rounded-full px-6 py-3.5 font-medium text-paper hover:bg-night-soft">
              Бүх хичээлийг үзэх
            </Link>
          </div>
          <AnnotatedExample />
        </div>
      </div>
    </section>
  )
}
