import type { PathColor } from '@/lib/curriculum'

/** Static class names per learning-path color (Tailwind needs literal strings). */
export const pathClasses: Record<
  PathColor,
  { fill: string; deep: string; tint: string; text: string; border: string; dot: string; hex: string }
> = {
  sun: { fill: 'bg-sun', deep: 'bg-sun-deep', tint: 'bg-sun-tint', text: 'text-sun-deep', border: 'border-sun', dot: 'bg-sun', hex: '#F2B705' },
  leaf: { fill: 'bg-leaf', deep: 'bg-leaf-deep', tint: 'bg-leaf-tint', text: 'text-leaf-deep', border: 'border-leaf', dot: 'bg-leaf', hex: '#1FA855' },
  violet: { fill: 'bg-violet', deep: 'bg-violet-deep', tint: 'bg-violet-tint', text: 'text-violet-deep', border: 'border-violet', dot: 'bg-violet', hex: '#8B5CF6' },
  coral: { fill: 'bg-coral', deep: 'bg-coral-deep', tint: 'bg-coral-tint', text: 'text-coral-deep', border: 'border-coral', dot: 'bg-coral', hex: '#F0453A' },
  magenta: { fill: 'bg-magenta', deep: 'bg-magenta-deep', tint: 'bg-magenta-tint', text: 'text-magenta-deep', border: 'border-magenta', dot: 'bg-magenta', hex: '#E6408F' },
  tangerine: { fill: 'bg-tangerine', deep: 'bg-tangerine-deep', tint: 'bg-tangerine-tint', text: 'text-tangerine-deep', border: 'border-tangerine', dot: 'bg-tangerine', hex: '#F97316' },
  sky: { fill: 'bg-sky', deep: 'bg-sky-deep', tint: 'bg-sky-tint', text: 'text-sky-deep', border: 'border-sky', dot: 'bg-sky', hex: '#0EA5E9' },
  teal: { fill: 'bg-teal', deep: 'bg-teal-deep', tint: 'bg-teal-tint', text: 'text-teal-deep', border: 'border-teal', dot: 'bg-teal', hex: '#14B8A6' },
}

/** Text color to use on a path fill (violet uses its deep shade with white text). */
export function onFill(color: PathColor): string {
  return color === 'violet' ? 'bg-violet-deep text-white' : `${pathClasses[color].fill} text-ink`
}
