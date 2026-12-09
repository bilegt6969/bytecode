import type { Block, Inline, PathColor } from '@/lib/curriculum'
import { headingIds, isExampleLabel } from '@/lib/curriculum'
import { pathClasses } from '@/lib/path-colors'
import { CodeBlock } from './CodeBlock'
import { CssSyntaxDiagram } from './CssSyntaxDiagram'
import { Embed } from './Embed'

function safeHref(href: string): string | undefined {
  if (href.startsWith('/') || href.startsWith('#')) return href
  try {
    const url = new URL(href)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : undefined
  } catch {
    return undefined
  }
}

function Inlines({ content }: { content: Inline[] }) {
  return (
    <>
      {content.map((inline, i) => {
        switch (inline.type) {
          case 'text':
            return <span key={i}>{inline.text}</span>
          case 'strong':
            return <strong key={i} className="font-semibold">{inline.text}</strong>
          case 'code':
            return (
              <code key={i} className="mx-[0.1em] rounded-md [overflow-wrap:anywhere] bg-surface/[0.08] px-1.5 py-[0.1em] font-mono text-[0.86em] text-fg">
                {inline.text}
              </code>
            )
          case 'link': {
            const href = safeHref(inline.href)
            const external = href && /^https?:/.test(href)
            return href ? (
              <a
                key={i}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="font-medium underline decoration-edge decoration-2 underline-offset-4 hover:decoration-fg"
              >
                {inline.text || href}
              </a>
            ) : (
              <span key={i}>{inline.text}</span>
            )
          }
          case 'break':
            return <br key={i} />
        }
      })}
    </>
  )
}

export function LessonContent({ blocks, color }: { blocks: Block[]; color: PathColor }) {
  const ids = headingIds(blocks)
  const exampleNumbers = new Map<number, number>()
  blocks.forEach((block, index) => {
    if (block.type === 'embed') exampleNumbers.set(index, exampleNumbers.size + 1)
  })
  return (
    <div className="text-body text-fg/90">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            if (isExampleLabel(block.text)) {
              return (
                <p key={index} className="mt-8 flex items-center gap-2 font-mono text-[0.85rem] text-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${pathClasses[color].fill}`} aria-hidden="true" />
                  {block.text.replace(/[:.]\s*$/, '')}
                </p>
              )
            }
            const id = ids.get(index)
            return (
              <h2 key={index} id={id} className="group mt-14 scroll-mt-24 text-h2 text-fg first:mt-0">
                {block.text}
                <a href={`#${id}`} className="ml-2 text-muted opacity-0 transition-opacity focus:opacity-100 group-hover:opacity-100" aria-label={`«${block.text}» хэсгийн холбоос`}>
                  #
                </a>
              </h2>
            )
          }
          case 'paragraph':
            return (
              <p key={index} className="mt-5">
                <Inlines content={block.content} />
              </p>
            )
          case 'note':
            return (
              <aside key={index} className={`mt-6 rounded-card border-l-4 ${pathClasses[color].border} ${pathClasses[color].wash} px-5 py-4`}>
                <p className="font-mono text-[0.8rem] text-muted">Тэмдэглэл</p>
                <p className="mt-1">
                  <Inlines content={block.content} />
                </p>
              </aside>
            )
          case 'list': {
            const List = block.ordered ? 'ol' : 'ul'
            return (
              <List key={index} className={`mt-5 space-y-2 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'} marker:text-faint`}>
                {block.items.map((item, i) => (
                  <li key={i} className="pl-1">
                    <Inlines content={item} />
                  </li>
                ))}
              </List>
            )
          }
          case 'code':
            return <CodeBlock key={index} code={block.code} language={block.language} output={block.output} />
          case 'embed':
            return <Embed key={index} src={block.src} provider={block.provider} index={exampleNumbers.get(index) ?? 0} />
          case 'image':
            return (
              <figure key={index} className="my-6">
                {/* External legacy images are hot-linked as before; plain img avoids proxying third-party hosts. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-w-full rounded-card border border-edge bg-surface"
                />
              </figure>
            )
          case 'table':
            return (
              <div key={index} className="my-6 overflow-x-auto rounded-card border border-edge bg-surface">
                <table className="w-full border-collapse text-left text-[0.95rem]">
                  {block.head.length > 0 && (
                    <thead className="bg-canvas">
                      <tr>
                        {block.head.map((cell, i) => (
                          <th key={i} scope="col" className="border-b border-hairline px-4 py-3 font-semibold">
                            <Inlines content={cell} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-b border-hairline last:border-0">
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3 align-top">
                            <Inlines content={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'diagram':
            return <CssSyntaxDiagram key={index} />
        }
      })}
    </div>
  )
}
