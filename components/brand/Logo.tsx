import Link from 'next/link'

/** Isometric cube mark in path colors + wordmark. Replaces the 382 KB raster-in-SVG logo. */
export function CubeMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 2.5 28 9.25 16 16 4 9.25Z" fill="#F2B705" />
      <path d="M4 9.25 16 16v13.5L4 22.75Z" fill="#E6408F" />
      <path d="M28 9.25 16 16v13.5l12-6.75Z" fill="#8B5CF6" />
      <path d="M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25Z" fill="none" stroke="#1B1530" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 9.25 16 16l12-6.75M16 16v13.5" fill="none" stroke="#1B1530" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

export function Logo({ tone = 'ink' }: { tone?: 'ink' | 'paper' }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 text-[1.2rem] font-semibold tracking-[-0.03em] ${tone === 'paper' ? 'text-paper' : 'text-ink'}`}
      aria-label="Bytecode нүүр хуудас"
    >
      <CubeMark />
      <span>bytecode</span>
    </Link>
  )
}
