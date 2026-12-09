'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/brand/Logo'

const links = [
  { href: '/courses', label: 'Хичээлүүд' },
  { href: '/about-us', label: 'Бидний тухай' },
  { href: '/contact-us', label: 'Холбоо барих' },
]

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
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-page items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav aria-label="Үндсэн цэс" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`rounded-full px-3.5 py-2 text-[0.95rem] transition-colors hover:text-ink ${
                isActive(link.href) ? 'text-ink' : 'text-graphite'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/courses/html/html-introduction"
            className="ml-3 rounded-full bg-ink px-4 py-2 text-[0.95rem] font-medium text-paper transition-transform active:scale-[0.98]"
          >
            Суралцаж эхлэх
          </Link>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Цэс хаах' : 'Цэс нээх'}</span>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M4 9h16M4 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper px-4 pb-10 pt-6 md:hidden">
          <nav aria-label="Гар утасны цэс" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className="border-b border-line py-4 text-h3"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/courses/html/html-introduction"
              onClick={() => setOpen(false)}
              className="mt-8 rounded-full bg-ink px-5 py-3.5 text-center font-medium text-paper"
            >
              Суралцаж эхлэх
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
