export function Family() {
  return (
    <section aria-labelledby="family-title" className="mx-auto max-w-page px-4 pt-28 sm:px-6 sm:pt-36">
      <div className="flex flex-col gap-6 rounded-frame border border-line bg-white p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 id="family-title" className="text-h2">Шалгалтын бэлтгэл хэрэгтэй юу?</h2>
          <p className="mt-3 text-body-lg text-graphite">
            IELTS, SAT-ийн бэлтгэлийг Bytecode-ийн санаачилсан MoriPrep хариуцдаг.
          </p>
        </div>
        <a
          href="https://moriprep.xyz"
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-ink px-6 py-3.5 font-medium transition-colors hover:bg-ink hover:text-paper"
        >
          MoriPrep руу очих
        </a>
      </div>
    </section>
  )
}
