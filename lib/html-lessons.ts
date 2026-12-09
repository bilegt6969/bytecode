import lessonData from '@/data/html-lessons.json'

export type LessonValue =
  | string
  | number
  | boolean
  | { [key: string]: LessonValue }

export interface HtmlLessonNode {
  type: string
  props: Record<string, LessonValue>
  children: Array<HtmlLessonNode | string>
}

export interface HtmlLesson {
  id: string
  title: string
  navigationTitle: string
  order: number
  content: HtmlLessonNode
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseValue(value: unknown): LessonValue {
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return value
  }

  if (isRecord(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, parseValue(child)])
    )
  }

  throw new Error('Invalid value in HTML lesson JSON')
}

function parseNode(value: unknown): HtmlLessonNode {
  if (
    !isRecord(value) ||
    typeof value.type !== 'string' ||
    !isRecord(value.props) ||
    !Array.isArray(value.children)
  ) {
    throw new Error('Invalid node in HTML lesson JSON')
  }

  return {
    type: value.type,
    props: Object.fromEntries(
      Object.entries(value.props).map(([key, child]) => [key, parseValue(child)])
    ),
    children: value.children.map((child) =>
      typeof child === 'string' ? child : parseNode(child)
    ),
  }
}

function parseLessons(value: unknown): HtmlLesson[] {
  if (!Array.isArray(value)) {
    throw new Error('HTML lesson JSON must be an array')
  }

  const ids = new Set<string>()
  const lessons = value.map((lesson): HtmlLesson => {
    if (
      !isRecord(lesson) ||
      typeof lesson.id !== 'string' ||
      !/^[a-zA-Z0-9-]+$/.test(lesson.id) ||
      typeof lesson.title !== 'string' ||
      typeof lesson.navigationTitle !== 'string' ||
      typeof lesson.order !== 'number'
    ) {
      throw new Error('Invalid HTML lesson metadata')
    }

    if (ids.has(lesson.id)) {
      throw new Error(`Duplicate HTML lesson id: ${lesson.id}`)
    }
    ids.add(lesson.id)

    return {
      id: lesson.id,
      title: lesson.title,
      navigationTitle: lesson.navigationTitle,
      order: lesson.order,
      content: parseNode(lesson.content),
    }
  })

  return lessons.sort((a, b) => a.order - b.order)
}

export const htmlLessons = parseLessons(lessonData)

export function getHtmlLesson(id: string): HtmlLesson | undefined {
  return htmlLessons.find((lesson) => lesson.id === id)
}
