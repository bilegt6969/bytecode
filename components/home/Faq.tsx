import Link from 'next/link'

const QA: { q: string; a: React.ReactNode }[] = [
  { q: 'Төлбөртэй юу?', a: 'Үгүй. Бүх хичээл үнэ төлбөргүй, бүртгэл шаардахгүй.' },
  {
    q: 'Англи хэл мэдэх шаардлагатай юу?',
    a: 'Үгүй. Тайлбар бүхэлдээ монгол хэлээр. Програмчлалын англи нэр томьёог хажууд нь бичсэн тул аажмаар цээжилнэ.',
  },
  {
    q: 'Хаанаас эхлэх вэ?',
    a: (
      <>
        <Link href="/courses/html/html-introduction" className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
          HTML Оршил
        </Link>{' '}
        хичээлээс. Дараа нь CSS, тэгээд JavaScript. Хичээл бүрийн төгсгөлд дараагийнх нь холбоос бий.
      </>
    ),
  },
  {
    q: 'Юу хэрэгтэй вэ?',
    a: 'Компьютер, интернэт хөтөч. Хичээлүүдийг утсаар уншиж болно, харин код бичихэд компьютер илүү тохиромжтой.',
  },
  { q: 'Python, C++, C# хэзээ нэмэгдэх вэ?', a: 'Python, C++-ийн хичээлүүд бүрэн нэмэгдсэн. C# бэлтгэгдэж байна, бэлэн болмогц энд нэмэгдэнэ.' },
  {
    q: 'IELTS, SAT-ийн бэлтгэл бий юу?',
    a: (
      <>
        Bytecode зөвхөн програмчлал заадаг. Шалгалтын бэлтгэлийг манай гэр бүлийн{' '}
        <a href="https://moriprep.xyz" className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
          MoriPrep
        </a>{' '}
        хариуцдаг.
      </>
    ),
  },
  {
    q: 'Хичээлд алдаа олбол яах вэ?',
    a: (
      <>
        <Link href="/contact-us" className="text-fg underline decoration-edge underline-offset-4 hover:decoration-fg">
          Холбоо барих
        </Link>{' '}
        хуудсаар бичээрэй. Бид засна.
      </>
    ),
  },
]

export function Faq() {
  return (
    <div className="mx-auto max-w-[52rem]">
      {QA.map(({ q, a }) => (
        <details key={q} className="group border-b border-hairline">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.0625rem] font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
            {q}
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-out group-open:rotate-180">
              <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <p className="-mt-1 max-w-[40rem] pb-6 text-body text-muted">{a}</p>
        </details>
      ))}
    </div>
  )
}
