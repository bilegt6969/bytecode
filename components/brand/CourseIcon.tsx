import type { Course } from '@/lib/curriculum'
import { pathClasses } from '@/lib/path-colors'

/** Small coloured square carrying the course's code mark, like an app icon. */
export function CourseIcon({ course, size = 'md' }: { course: Pick<Course, 'color' | 'mark'>; size?: 'sm' | 'md' | 'lg' }) {
  const box = { sm: 'h-5 w-5 rounded-[5px] text-[0.55rem]', md: 'h-7 w-7 rounded-[7px] text-[0.68rem]', lg: 'h-12 w-12 rounded-[12px] text-[1rem]' }[size]
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-mono font-semibold tracking-[-0.04em] text-black ${box} ${pathClasses[course.color].fill}`}
    >
      {course.mark}
    </span>
  )
}
