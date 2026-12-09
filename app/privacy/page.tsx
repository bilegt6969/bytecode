import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Нууцлал',
  description: 'Bytecode ямар мэдээлэл цуглуулдаг, хэрхэн ашигладаг тухай.',
  path: '/privacy',
})

const ITEMS: { t: string; d: React.ReactNode }[] = [
  { t: 'Бүртгэл шаардахгүй', d: 'Хичээл уншиж, код бичихэд нэр, имэйл, нууц үг шаардахгүй.' },
  {
    t: 'Хичээлийн ахиц таны хөтөч дээр',
    d: 'Дуусгасан хичээлийн тэмдэглэгээ зөвхөн таны төхөөрөмжийн хөтөчид хадгалагдана. Бидэнд илгээгддэггүй.',
  },
  {
    t: 'Багшид илгээх код',
    d: 'Ахицын код таны бичсэн нэр, дуусгасан хичээлийг агуулна. Кодыг та өөрөө хэнд илгээхээ шийднэ. Багшийн ангийн жагсаалт зөвхөн багшийн хөтөчид хадгалагдах бөгөөд бидэнд ирдэггүй.',
  },
  {
    t: 'Офлайнд татсан хичээл',
    d: 'Татсан хичээлүүд таны төхөөрөмжид хадгалагдана. Хичээлийн хуудасны “Устгах” товчоор эсвэл хөтөчийн тохиргооноос хүссэн үедээ устгана.',
  },
  {
    t: 'Холбоо барих маягт',
    d: (
      <>
        <Link href="/contact-us" className="text-fg underline decoration-edge underline-offset-4">
          Холбоо барих
        </Link>{' '}
        маягт болон сургуулийн бүртгэлийн маягтаар илгээсэн мэдээллийг зөвхөн танд хариу бичихэд ашиглана.
      </>
    ),
  },
  {
    t: 'Зочилсон тоо',
    d: 'Хэдэн хүн аль хуудсыг үзсэнийг нэргүйгээр тоолдог (Vercel Analytics). Cookie ашигладаггүй, хүнийг тодорхойлдоггүй.',
  },
  { t: 'Зар сурталчилгаагүй', d: 'Bytecode зар сурталчилгаа харуулдаггүй, мэдээллийг худалддаггүй, бусдад дамжуулдаггүй.' },
  {
    t: 'Хүүхдийн мэдээлэл',
    d: 'Ихэнх суралцагч маань хүүхэд. Ирээдүйд судалгаа хийвэл эцэг эх, сургуулийн бичгээр өгсөн зөвшөөрөлтэйгээр, нэргүй өгөгдлөөр л хийнэ.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-prose px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <h1 className="text-display">Нууцлал</h1>
      <p className="mt-5 text-body text-muted">Шинэчилсэн: 2026 оны 12-р сар.</p>
      <ul className="mt-12 divide-y divide-hairline border-y border-hairline">
        {ITEMS.map((i) => (
          <li key={i.t} className="py-6">
            <h2 className="text-h3">{i.t}</h2>
            <p className="mt-2 text-body text-muted">{i.d}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-body text-muted">
        Мэдээллээ устгуулах бол{' '}
        <Link href="/contact-us" className="text-fg underline decoration-edge underline-offset-4">
          бидэнд бичээрэй
        </Link>
        .
      </p>
    </div>
  )
}
