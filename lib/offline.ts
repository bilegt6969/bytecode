import { lessonHref, type Course } from '@/lib/curriculum'

/** Every page of a course, in the order a download stores them. */
export function coursePaths(course: Course): string[] {
  return [`/courses/${course.slug}`, ...course.lessons.map(lessonHref)]
}
