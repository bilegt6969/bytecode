import Link from 'next/link'

export function StartCta({ href, minutes, title }: { href: string; minutes: number; title: string }) {
  return (
    <section aria-labelledby="start-title" className="mx-auto max-w-page px-4 pt-28 text-center sm:px-6 sm:pt-40">
      <h2 id="start-title" className="mx-auto max-w-[16ch] text-display">
        Эхний хичээл ≈ {minutes} минут.
      </h2>
      <p className="mx-auto mt-5 max-w-md text-body-lg text-graphite">
        «{title}» хичээлээс эхэлж, өөрийн хурдаар үргэлжлүүлээрэй.
      </p>
      <Link
        href={href}
        className="mt-9 inline-flex rounded-full bg-ink px-7 py-4 font-medium text-paper transition-transform active:scale-[0.98]"
      >
        Хичээлийг эхлүүлэх
      </Link>
    </section>
  )
}
