/**
 * Hand-drawn marks. A fixed library of paths (not random), each with a job:
 * pointing at the thing a handwritten note explains.
 */
const PATHS = {
  // Curved arrow pointing down-left.
  arrowDownLeft: { viewBox: '0 0 120 90', d: 'M112 8c-22 4-52 14-70 36-9 11-14 24-16 36m0 0c-6-9-13-14-21-17m21 17c3-9 9-16 17-20' },
  // Curved arrow pointing left.
  arrowLeft: { viewBox: '0 0 140 60', d: 'M134 40c-30-22-72-28-118-12m0 0c8-8 15-12 24-15m-24 15c9 3 17 8 22 15' },
  // Curved arrow pointing up-right.
  arrowUpRight: { viewBox: '0 0 120 90', d: 'M8 82c14-6 30-22 44-40 12-15 26-26 52-32m0 0c-9-1-18 0-25 3m25-3c-5 7-8 15-9 24' },
  // Loose underline.
  underline: { viewBox: '0 0 200 20', d: 'M4 13c40-7 92-9 136-6 18 1 36 3 56 1' },
  // Loose circle.
  circle: { viewBox: '0 0 160 70', d: 'M118 10C92 2 38 4 16 22 2 34 10 54 40 62c34 9 92 6 108-16 10-14-4-30-34-36-18-4-40-3-58 1' },
} as const

export type ScribbleName = keyof typeof PATHS

export function Scribble({
  name,
  className = '',
  draw = false,
  delay = 0,
  stretch = false,
}: {
  name: ScribbleName
  className?: string
  draw?: boolean
  delay?: number
  /** Fill the box exactly (for underlines whose width follows the text). */
  stretch?: boolean
}) {
  const p = PATHS[name]
  return (
    <svg
      viewBox={p.viewBox}
      preserveAspectRatio={stretch ? 'none' : undefined}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={p.d}
        stroke="currentColor"
        strokeWidth="2.6"
        vectorEffect={stretch ? 'non-scaling-stroke' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        style={draw ? { strokeDasharray: 1, strokeDashoffset: 1, animationDelay: `${delay}ms` } : undefined}
        className={draw ? 'animate-draw' : undefined}
      />
    </svg>
  )
}
