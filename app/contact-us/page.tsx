import type { Metadata } from 'next'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Холбоо барих',
  description: 'Bytecode-той холбогдох.',
}

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-page gap-12 px-4 pb-8 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
      <header>
        <h1 className="text-display">Холбоо барих</h1>
        <p className="mt-5 max-w-md text-body-lg text-graphite">
          Хичээлийн талаар санал, алдаа олсон, хамтран ажиллах санаа байна уу? Доорх маягтаар бичээрэй.
        </p>
      </header>
      <div className="max-w-xl">
        <ContactForm />
      </div>
    </div>
  )
}
