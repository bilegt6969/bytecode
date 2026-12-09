import type { Metadata } from 'next'
import Image from 'next/image'
import founderImage from '../../img/founder.png'

export const metadata: Metadata = {
  title: 'Бидний тухай',
  description: 'Bytecode бол програмчлалыг монгол хэлээр, үнэ төлбөргүй заадаг санаачилга.',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-page px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <header className="max-w-4xl">
        <h1 className="text-display">
          Бүх хүнд.
          <span className="block text-graphite">Залуучуудын хүчээр.</span>
        </h1>
      </header>

      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        <section aria-labelledby="story">
          <h2 id="story" className="text-h2">Бидний түүх</h2>
          <div className="mt-5 max-w-prose space-y-4 text-body-lg text-graphite">
            <p>
              Код, програмчлал сурах хүсэлтэй монгол залуус олон бий. Гэвч ихэнх эх сурвалж англи хэл дээр байдаг тул олон хүүхэд
              урам хугарч, дундаас нь орхидог.
            </p>
            <p>Энэ саадыг арилгахын тулд бид 2023 оны 5-р сард Bytecode-ийг үүсгэн байгуулсан.</p>
          </div>
        </section>
        <section aria-labelledby="aim">
          <h2 id="aim" className="text-h2">Бидний зорилго</h2>
          <p className="mt-5 max-w-prose text-body-lg text-graphite">
            Програмчлалын мэдлэгийг хүн бүрт үнэ төлбөргүй хүргэх. Санхүүгийн болон хэлний саадгүйгээр код сурах боломжийг бүх
            хүнд нээх.
          </p>
        </section>
      </div>

      <section aria-labelledby="team" className="mt-24 border-t border-line pt-12">
        <h2 id="team" className="text-h2">Баг</h2>
        <figure className="mt-8 flex items-center gap-5">
          <Image src={founderImage} alt="Bilegt Amartuvshin" className="h-24 w-24 rounded-full object-cover" sizes="96px" />
          <figcaption>
            <p className="text-h3">Bilegt Amartuvshin</p>
            <p className="text-graphite">Үүсгэн байгуулагч</p>
          </figcaption>
        </figure>
      </section>
    </div>
  )
}
