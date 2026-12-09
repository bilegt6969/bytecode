import Link from 'next/link'

/** Isometric cube in brand colours + wordmark. */
export function CubeMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 2.5 28 9.25 16 16 4 9.25Z" fill="#F5B800" />
      <path d="M4 9.25 16 16v13.5L4 22.75Z" fill="#E6408F" />
      <path d="M28 9.25 16 16v13.5l12-6.75Z" fill="#8B5CF6" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link
      href="/"
      className="press inline-flex items-center gap-2 text-[1.0625rem] font-semibold tracking-[-0.035em] text-fg"
      aria-label="Bytecode нүүр хуудас"
    >
      <CubeMark />
      <span>bytecode</span>
    </Link>
  )
}
