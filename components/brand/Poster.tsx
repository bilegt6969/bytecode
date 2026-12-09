import type { Course } from '@/lib/curriculum'
import { pathClasses } from '@/lib/path-colors'

/**
 * Course poster drawn in CSS: continues the grainy sunburst/ring posters of the
 * original Bytecode site at zero image weight.
 */
export function Poster({ course, className = '' }: { course: Pick<Course, 'color' | 'poster'>; className?: string }) {
  const c = pathClasses[course.color].hex
  const art: Record<Course['poster'], React.CSSProperties> = {
    sunburst: {
      background: `repeating-conic-gradient(from 0deg at 50% 62%, ${c} 0deg 7deg, transparent 7deg 15deg)`,
      maskImage: 'radial-gradient(circle at 50% 62%, #000 0 58%, transparent 59%)',
    },
    ring: {
      background: `radial-gradient(circle at 50% 58%, transparent 0 30%, ${c} 31% 47%, transparent 48%)`,
    },
    pinwheel: {
      background: `repeating-conic-gradient(from 10deg at 50% 58%, ${c} 0deg 22deg, #FBFAFF 22deg 24deg, transparent 24deg 45deg)`,
      maskImage: 'radial-gradient(circle at 50% 58%, #000 0 52%, transparent 53%)',
    },
    stripes: {
      background: `repeating-linear-gradient(-35deg, ${c} 0 14px, transparent 14px 30px)`,
      maskImage: 'radial-gradient(ellipse at 50% 60%, #000 0 45%, transparent 46%)',
    },
    grid: {
      background: `radial-gradient(circle, ${c} 0 5px, transparent 6px) 0 0 / 24px 24px`,
      maskImage: 'radial-gradient(circle at 50% 58%, #000 0 48%, transparent 49%)',
    },
    orbit: {
      background: `repeating-radial-gradient(circle at 50% 60%, ${c} 0 6px, transparent 6px 20px)`,
      maskImage: 'radial-gradient(circle at 50% 60%, #000 0 50%, transparent 51%)',
    },
  }
  return (
    <div aria-hidden="true" className={`grain relative overflow-hidden bg-night ${className}`}>
      <div className="absolute inset-0" style={art[course.poster]} />
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(120% 80% at 50% 110%, ${c}55, transparent 60%)` }}
      />
    </div>
  )
}
