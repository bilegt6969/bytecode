import { z } from 'zod'

export const inlineSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), text: z.string() }),
  z.object({ type: z.literal('code'), text: z.string() }),
  z.object({ type: z.literal('strong'), text: z.string() }),
  z.object({ type: z.literal('link'), href: z.string(), text: z.string() }),
  z.object({ type: z.literal('break') }),
])

const inlines = z.array(inlineSchema)

export const blockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), text: z.string().min(1) }),
  z.object({ type: z.literal('paragraph'), content: inlines }),
  z.object({ type: z.literal('note'), content: inlines }),
  z.object({ type: z.literal('list'), ordered: z.boolean(), items: z.array(inlines) }),
  z.object({ type: z.literal('code'), language: z.string(), code: z.string(), output: z.string().optional() }),
  z.object({ type: z.literal('embed'), provider: z.string(), src: z.string().url().startsWith('https://') }),
  z.object({
    type: z.literal('image'),
    src: z.string().url(),
    alt: z.string(),
    width: z.number().optional(),
    height: z.number().optional(),
  }),
  z.object({ type: z.literal('table'), head: z.array(inlines), rows: z.array(z.array(inlines)) }),
  z.object({ type: z.literal('diagram'), id: z.enum(['css-syntax']) }),
])

export const lessonSchema = z.object({
  slug: z.string().regex(/^[a-zA-Z0-9-]+$/),
  title: z.string().min(1),
  term: z.string().optional(),
  navTitle: z.string(),
  /** Only lessons converted from the old site have one; it drives the /cources redirects. */
  legacyPath: z.string().startsWith('/cources/').optional(),
  blocks: z.array(blockSchema),
})

export type Inline = z.infer<typeof inlineSchema>
export type Block = z.infer<typeof blockSchema>
export type LessonSource = z.infer<typeof lessonSchema>
