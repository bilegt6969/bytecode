import type { PathColor } from '@/lib/curriculum'

/** Static class names per learning-path colour (Tailwind needs literal strings). */
export const pathClasses: Record<
  PathColor,
  { fill: string; text: string; wash: string; border: string; stroke: string; hex: string }
> = {
  sun: { fill: 'bg-sun', text: 'text-sun-soft', wash: 'bg-sun-wash', border: 'border-sun', stroke: 'stroke-sun', hex: '#F5B800' },
  leaf: { fill: 'bg-leaf', text: 'text-leaf-soft', wash: 'bg-leaf-wash', border: 'border-leaf', stroke: 'stroke-leaf', hex: '#22C55E' },
  violet: { fill: 'bg-violet', text: 'text-violet-soft', wash: 'bg-violet-wash', border: 'border-violet', stroke: 'stroke-violet', hex: '#8B5CF6' },
  coral: { fill: 'bg-coral', text: 'text-coral-soft', wash: 'bg-coral-wash', border: 'border-coral', stroke: 'stroke-coral', hex: '#F0453A' },
  magenta: { fill: 'bg-magenta', text: 'text-magenta-soft', wash: 'bg-magenta-wash', border: 'border-magenta', stroke: 'stroke-magenta', hex: '#E6408F' },
  tangerine: { fill: 'bg-tangerine', text: 'text-tangerine-soft', wash: 'bg-tangerine-wash', border: 'border-tangerine', stroke: 'stroke-tangerine', hex: '#F97316' },
  sky: { fill: 'bg-sky', text: 'text-sky-soft', wash: 'bg-sky-wash', border: 'border-sky', stroke: 'stroke-sky', hex: '#0EA5E9' },
  teal: { fill: 'bg-teal', text: 'text-teal-soft', wash: 'bg-teal-wash', border: 'border-teal', stroke: 'stroke-teal', hex: '#14B8A6' },
}
