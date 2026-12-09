import { z } from 'zod'
import htmlLessons from '@/content/curriculum/html.lessons.json'
import cssLessons from '@/content/curriculum/css.lessons.json'
import javascriptLessons from '@/content/curriculum/javascript.lessons.json'
import pythonLessons from '@/content/curriculum/python.lessons.json'
import cppLessons from '@/content/curriculum/cpp.lessons.json'
import { lessonSchema, type Block, type Inline, type LessonSource } from './schema'

export type { Block, Inline } from './schema'

export type PathColor = 'sun' | 'leaf' | 'violet' | 'coral' | 'magenta' | 'tangerine' | 'sky' | 'teal'
export type CourseSlug = 'html' | 'css' | 'javascript' | 'python' | 'cpp' | 'csharp'

export interface Heading {
  id: string
  text: string
}

export interface Lesson extends LessonSource {
  course: CourseSlug
  number: number
  minutes: number
  examples: number
  headings: Heading[]
}

export interface Course {
  slug: CourseSlug
  name: string
  color: PathColor
  mark: string
  poster: 'sunburst' | 'ring' | 'pinwheel' | 'stripes' | 'grid' | 'orbit'
  summary: string
  description: string
  lessons: Lesson[]
  minutes: number
}

export interface Track {
  slug: string
  title: string
  description: string
  courses: Course[]
}

/** Headings that only introduce an embedded example. They are shown as labels, not as sections. */
export function isExampleLabel(text: string): boolean {
  return /^(жишээ|жишээ нь|жишээ код|example)\s*[:.]?$/i.test(text.trim().replace(/\s+/g, ' '))
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60)
}

function inlineText(content: Inline[]): string {
  return content.map((i) => (i.type === 'break' ? ' ' : i.text)).join('')
}

function blockText(block: Block): string {
  switch (block.type) {
    case 'heading':
      return block.text
    case 'paragraph':
    case 'note':
      return inlineText(block.content)
    case 'list':
      return block.items.map(inlineText).join(' ')
    case 'code':
      return block.code
    case 'table':
      return [...block.head, ...block.rows.flat()].map(inlineText).join(' ')
    default:
      return ''
  }
}

/** Reading estimate: ~150 words per minute plus ~1 minute per runnable example. Always shown as an estimate. */
function estimateMinutes(blocks: Block[]): number {
  const words = blocks.map(blockText).join(' ').split(/\s+/).filter(Boolean).length
  const examples = blocks.filter((b) => b.type === 'embed').length
  return Math.max(2, Math.round(words / 150 + examples))
}

export function headingIds(blocks: Block[]): Map<number, string> {
  const ids = new Map<number, string>()
  const seen = new Map<string, number>()
  blocks.forEach((block, index) => {
    if (block.type !== 'heading' || isExampleLabel(block.text)) return
    const base = slugifyHeading(block.text) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    ids.set(index, count ? `${base}-${count + 1}` : base)
  })
  return ids
}

function buildLessons(course: CourseSlug, raw: unknown): Lesson[] {
  const parsed = z.array(lessonSchema).parse(raw)
  return parsed.map((lesson, i) => {
    const ids = headingIds(lesson.blocks)
    const headings: Heading[] = []
    lesson.blocks.forEach((block, index) => {
      const id = ids.get(index)
      if (id && block.type === 'heading') headings.push({ id, text: block.text })
    })
    return {
      ...lesson,
      course,
      number: i + 1,
      minutes: estimateMinutes(lesson.blocks),
      examples: lesson.blocks.filter((b) => b.type === 'embed').length,
      headings,
    }
  })
}

function course(def: Omit<Course, 'minutes' | 'lessons'>, raw: unknown = []): Course {
  const lessons = buildLessons(def.slug, raw)
  return { ...def, lessons, minutes: lessons.reduce((sum, l) => sum + l.minutes, 0) }
}

export const courses: Course[] = [
  course(
    {
      slug: 'html',
      name: 'HTML',
      color: 'sun',
      mark: '</>',
      poster: 'sunburst',
      summary: 'Вэб хуудасны бүтэц',
      description:
        'Вэб хуудас бүхэн HTML-ээр эхэлдэг. Гарчиг, догол мөр, холбоос, зураг, хүснэгт зэрэг элементүүдээр хуудасны бүтцийг бүтээж сурна.',
    },
    htmlLessons,
  ),
  course(
    {
      slug: 'css',
      name: 'CSS',
      color: 'leaf',
      mark: '{ }',
      poster: 'ring',
      summary: 'Өнгө, зай, байрлал',
      description:
        'HTML-ээр бүтээсэн хуудсандаа өнгө, фонт, зай, хүрээ, байрлал өгч загварчилна. Сонгогч, box model, position зэрэг үндсэн ойлголтуудыг хамарна.',
    },
    cssLessons,
  ),
  course(
    {
      slug: 'javascript',
      name: 'JavaScript',
      color: 'violet',
      mark: '=>',
      poster: 'pinwheel',
      summary: 'Хуудсанд үйлдэл нэмэх',
      description:
        'Вэб хуудсыг амьд, интерактив болгодог програмчлалын хэл. Хувьсагч, өгөгдлийн төрөл, функц, обьект, тэмдэгт мөрөөс эхэлнэ.',
    },
    javascriptLessons,
  ),
  course({
    slug: 'python',
    name: 'Python',
    color: 'coral',
    mark: 'print()',
    poster: 'stripes',
    summary: 'Анхны програмчлалын хэл',
    description: 'Энгийн, ойлгомжтой бичиглэлтэй, шинжлэх ухаан, автоматжуулалт, вэб зэрэг олон салбарт хэрэглэгддэг хэл.',
  }, pythonLessons),
  course({
    slug: 'cpp',
    name: 'C++',
    color: 'magenta',
    mark: '++',
    poster: 'grid',
    summary: 'Хурд ба систем',
    description:
      'Програм хангамж, тоглоом, системийн програмчлалд хэрэглэгддэг хурдан, хүчирхэг хэл. Хувьсагч, нөхцөл, давталт, массив, функцээс эхэлж олимпиадын бодлого бодох арга хүртэл.',
  }, cppLessons),
  course({
    slug: 'csharp',
    name: 'C#',
    color: 'tangerine',
    mark: '#',
    poster: 'orbit',
    summary: 'Програм ба тоглоом',
    description: 'Windows програм, вэб сервис, Unity тоглоом бүтээхэд өргөн хэрэглэгддэг хэл.',
  }),
]

export const tracks: Track[] = [
  {
    slug: 'web',
    title: 'Вэб хөгжүүлэлт',
    description: 'HTML, CSS, JavaScript гурвыг дарааллаар нь сурвал өөрийн вэб хуудсыг эхнээс нь бүтээж чадна.',
    courses: courses.filter((c) => ['html', 'css', 'javascript'].includes(c.slug)),
  },
  {
    slug: 'languages',
    title: 'Програмчлалын хэлүүд',
    description: 'Python-оос эхэлж програмчлалын үндсийг сурна. Дараа нь олимпиадад хэрэглэгддэг C++ руу шилжинэ. C# хэлний хичээлүүд бэлтгэгдэж байна.',
    courses: courses.filter((c) => ['python', 'cpp', 'csharp'].includes(c.slug)),
  },
]

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug)
}

export function getLesson(courseSlug: string, lessonSlug: string) {
  const c = getCourse(courseSlug)
  if (!c) return undefined
  const index = c.lessons.findIndex((l) => l.slug === lessonSlug)
  if (index < 0) return undefined
  return {
    course: c,
    lesson: c.lessons[index],
    previous: c.lessons[index - 1],
    next: c.lessons[index + 1] ?? nextCourseStart(c),
  }
}

/** After the last lesson of a course, point to the first lesson of the next course in the same track. */
function nextCourseStart(c: Course): Lesson | undefined {
  const track = tracks.find((t) => t.courses.includes(c))
  const following = track?.courses.slice(track.courses.indexOf(c) + 1).find((x) => x.lessons.length)
  return following?.lessons[0]
}

export const allLessons = courses.flatMap((c) => c.lessons)

export const stats = {
  lessons: allLessons.length,
  examples: allLessons.reduce((sum, l) => sum + l.examples, 0),
  availableCourses: courses.filter((c) => c.lessons.length).length,
}

/** Mongolian ↔ English term pairs taken from real lesson titles, e.g. "Сонгогч /Selector/". */
export const glossary = allLessons
  .filter((l) => l.term && /[Ѐ-ӿ]/.test(l.title))
  .map((l) => ({
    mn: l.title.replace(/^(HTML|CSS|JS|JavaScript)\s+/i, ''),
    en: l.term as string,
    href: lessonHref(l),
    color: getCourse(l.course)!.color,
  }))

export function lessonHref(lesson: Pick<Lesson, 'course' | 'slug'>): string {
  return `/courses/${lesson.course}/${lesson.slug}`
}
