/** Native replacement for the dead abcd.mn "CSS syntax" image, annotated by hand. */
export function CssSyntaxDiagram() {
  return (
    <figure className="my-8 rounded-card border border-line bg-white p-6 sm:p-8">
      <div className="overflow-x-auto">
        <div className="min-w-[34rem] font-mono text-[1.35rem]">
          <div className="flex items-end gap-[0.6ch] pt-12">
            <span className="relative rounded-md bg-violet-tint px-1.5 text-violet-deep">
              h1
              <span className="absolute -top-11 left-0 whitespace-nowrap font-hand text-[1.35rem] text-violet-deep">сонгогч</span>
            </span>
            <span>{'{'}</span>
            <span className="relative rounded-md bg-leaf-tint px-1.5 text-leaf-deep">
              color
              <span className="absolute -top-11 left-0 whitespace-nowrap font-hand text-[1.35rem] text-leaf-deep">шинж чанар</span>
            </span>
            <span>:</span>
            <span className="relative rounded-md bg-sun-tint px-1.5 text-sun-deep">
              blue
              <span className="absolute -top-11 left-0 whitespace-nowrap font-hand text-[1.35rem] text-sun-deep">утга</span>
            </span>
            <span>;</span>
            <span className="text-graphite">font-size: 12px;</span>
            <span>{'}'}</span>
          </div>
          <div className="mt-3 flex gap-[0.6ch] text-[0.9rem]">
            <span className="invisible">h1 {'{'}</span>
            <span className="border-t-2 border-ink pt-1 font-sans text-graphite">тунхаглал /declaration/</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-[0.95rem] text-graphite">
        Сонгогч аль элементийг загварчлахыг заана. Хаалтан доторх тунхаглал бүр шинж чанар, утгаас бүрдэж, цэг таслалаар төгсөнө.
      </figcaption>
    </figure>
  )
}
