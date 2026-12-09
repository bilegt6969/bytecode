// Bytecode Ultra: the three environments and the planned initiatives, each with an honest status.
// Update a status here only when the work actually ships.

type Status = 'done' | 'building' | 'planned'

const STATUS: Record<Status, { label: string; className: string }> = {
  done: { label: 'Хийгдсэн', className: 'border-leaf/40 bg-leaf-wash text-leaf-soft' },
  building: { label: 'Хийгдэж буй', className: 'border-sun/40 bg-sun-wash text-sun-soft' },
  planned: { label: 'Төлөвлөсөн', className: 'border-edge text-faint' },
}

const ENVIRONMENTS: { number: string; title: string; lead: string; items: { title: string; note: string; status: Status }[] }[] = [
  {
    number: '01',
    title: 'Сурагчийн платформ',
    lead: 'Сурах туршлага өөрөө.',
    items: [
      { title: 'Бүтэцтэй хөтөлбөр', note: 'Зорилго, тайлбар, жишээ, дасгалтай хичээлүүд', status: 'building' },
      { title: 'Хөтөч дээрх код засварлагч', note: 'HTML, CSS, JS-ийг шууд ажиллуулна; Python дараа нь', status: 'building' },
      { title: 'Дасгалын автомат шалгалт', note: 'Тест, алдаа засах, үр дүн таах даалгавар', status: 'planned' },
      { title: 'Сурагчийн самбар', note: 'Бүртгэлгүй ахиц ба үргэлжлүүлэх хичээл бэлэн; давтах сэдэв дараа нь', status: 'building' },
      { title: 'Интервалтай давталт', note: '1, 3, 7, 14, 30 хоногийн дараа сэргээнэ', status: 'planned' },
      { title: 'Офлайн хичээл', note: 'Хичээлийг хэвлэж тарааж болно; офлайн апп дараа нь', status: 'building' },
      { title: 'Сурагчийн портфолио', note: 'Өөрийн бүтээсэн төслүүдээ нийтлэх', status: 'planned' },
    ],
  },
  {
    number: '02',
    title: 'Сургуулийн дэд бүтэц',
    lead: 'Багш, сургуульд зориулсан хэрэгсэл.',
    items: [
      { title: 'Сургуулийн хөтөлбөрт нэвтрүүлэх', note: 'Хэнтий аймгийн 2 сургууль', status: 'done' },
      { title: 'Багшийн бүртгэл, анги удирдах', note: 'Даалгавар өгөх, ангийн ахицыг харах', status: 'planned' },
      { title: 'Сургалтын ахицын хэмжилт', note: 'Сурагч хаана бэрхшээж байгааг харуулна', status: 'planned' },
      { title: 'Өмнөх ба дараах үнэлгээ', note: 'Модулийн өмнө, дараа мэдлэгийг хэмжинэ', status: 'planned' },
    ],
  },
  {
    number: '03',
    title: 'Судалгаа ба нийгэмлэг',
    lead: 'Монгол хүүхэд хэрхэн код сурдгийг судлах.',
    items: [
      { title: 'Сургалтын шинжлэх ухааны лаб', note: 'Монгол хэл дээрх програмчлалын сургалтын судалгаа', status: 'planned' },
      { title: 'Жил бүрийн тайлан', note: 'Тоо бүрийн тайлбар /impact хуудсанд; бүтэн тайлан 2027 онд', status: 'building' },
      { title: 'Залуу багш нарын тэтгэлэгт хөтөлбөр', note: 'Залуучуудыг технологийн багш болгон бэлтгэнэ', status: 'planned' },
    ],
  },
]

export function Roadmap() {
  return (
    <div className="mx-auto max-w-page">
      <ul aria-label="Тэмдэглэгээ" className="flex flex-wrap justify-center gap-2">
        {(Object.keys(STATUS) as Status[]).map((s) => (
          <li key={s} className={`rounded-full border px-3 py-1 text-[0.8125rem] font-medium ${STATUS[s].className}`}>
            {STATUS[s].label}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {ENVIRONMENTS.map((env) => (
          <section key={env.number} aria-labelledby={`env-${env.number}`} className="rounded-panel border border-hairline bg-surface p-6">
            <p className="eyebrow-number" aria-hidden="true">{env.number}</p>
            <h3 id={`env-${env.number}`} className="mt-3 text-h2">{env.title}</h3>
            <p className="mt-1 text-small text-muted">{env.lead}</p>
            <ul className="mt-6">
              {env.items.map((item) => (
                <li key={item.title} className="flex items-start justify-between gap-4 border-t border-hairline py-4">
                  <div>
                    <p className="text-[0.9375rem] font-medium tracking-[-0.01em] text-fg">{item.title}</p>
                    <p className="mt-0.5 text-[0.8125rem] text-faint">{item.note}</p>
                  </div>
                  <span className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[0.75rem] font-medium ${STATUS[item.status].className}`}>
                    {STATUS[item.status].label}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
