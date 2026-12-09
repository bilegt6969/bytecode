'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/brand/Logo'

const links = [
  { href: '/courses', label: 'Хичээлүүд' },
  { href: '/schools', label: 'Сургуулиуд' },
  { href: '/teachers', label: 'Багш нарт' },
  { href: '/impact', label: 'Нөлөө' },
  { href: '/blog', label: 'Блог' },
  { href: '/about-us', label: 'Бидний тухай' },
]

const START = '/courses/html/html-introduction'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/[0.06] bg-black/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-full max-w-page items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav aria-label="Үндсэн цэс" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`rounded-full px-3 py-2 text-small font-medium transition-colors duration-200 hover:text-fg ${
                isActive(link.href) ? 'text-fg' : 'text-muted'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/en" lang="en" className="rounded-full px-3 py-2 text-small font-medium text-muted transition-colors duration-200 hover:text-fg">
            EN
          </Link>
          <Link href={START} className="press ml-2 inline-flex h-9 items-center rounded-full bg-fg px-4 text-small font-medium text-canvas hover:bg-white">
            Суралцаж эхлэх
          </Link>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="press -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Цэс хаах' : 'Цэс нээх'}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            ) : (
              <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-canvas px-4 pb-10 pt-4 lg:hidden">
          <nav aria-label="Гар утасны цэс" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className="border-b border-hairline py-4 text-h2"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact-us" onClick={() => setOpen(false)} className="border-b border-hairline py-4 text-h2">
              Холбоо барих
            </Link>
            <Link href="/en" lang="en" onClick={() => setOpen(false)} className="border-b border-hairline py-4 text-h2">
              English
            </Link>
            <Link href={START} onClick={() => setOpen(false)} className="btn-primary mt-8 h-12">
              Суралцаж эхлэх
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
