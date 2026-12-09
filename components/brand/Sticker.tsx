import type { PathColor } from '@/lib/curriculum'
import { onFill } from '@/lib/path-colors'

/** Die-cut code-token sticker. Used only as a path identity mark. */
export function Sticker({
  children,
  color,
  tilt = -4,
  className = '',
}: {
  children: React.ReactNode
  color: PathColor
  tilt?: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${tilt}deg)` }}
      className={`inline-flex select-none items-center rounded-[10px] border-[3px] border-white px-2.5 py-1 font-mono text-[0.95rem] font-semibold shadow-sticker ${onFill(color)} ${className}`}
    >
      {children}
    </span>
  )
}
