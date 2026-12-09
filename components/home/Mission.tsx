import { Scribble } from '@/components/brand/Scribble'

export function Mission() {
  return (
    <section aria-labelledby="mission-title" className="mx-auto max-w-page px-4 pt-28 sm:px-6 sm:pt-40">
      <h2 id="mission-title" className="sr-only">Бидний зорилго</h2>
      <blockquote className="max-w-5xl">
        <p className="text-display leading-[1.04]">
          Код сурах хүсэл олон хүүхдэд бий.{' '}
          <span className="block text-graphite">
            Англи хэл саад болох{' '}
            <span className="relative inline-block">
              ёсгүй.
              <Scribble name="underline" stretch className="absolute -bottom-2 left-0 h-3 w-full text-coral" />
            </span>
          </span>
        </p>
      </blockquote>

      <dl className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
        <div>
          <dt className="font-mono text-[0.85rem] text-graphite">2023.05</dt>
          <dd className="mt-2 text-body-lg">Монгол залуучууд үүсгэн байгуулсан.</dd>
        </div>
        <div>
          <dt className="font-mono text-[0.85rem] text-graphite">Хэнд зориулсан бэ</dt>
          <dd className="mt-2 text-body-lg">Бүх хүнд. Залуучуудын хүчээр.</dd>
        </div>
        <div>
          <dt className="font-mono text-[0.85rem] text-graphite">Үнэ</dt>
          <dd className="mt-2 text-body-lg">Үнэ төлбөргүй. Бүртгэлгүйгээр уншина.</dd>
        </div>
      </dl>
    </section>
  )
}
