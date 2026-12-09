import Image from 'next/image'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid'
import { createElement, type CSSProperties, type ReactNode } from 'react'
import type { HtmlLessonNode, LessonValue } from '@/lib/html-lessons'

const allowedTags = new Set([
  'a',
  'br',
  'code',
  'div',
  'h1',
  'h2',
  'h3',
  'h4',
  'iframe',
  'li',
  'ol',
  'p',
  'pre',
  'section',
  'span',
  'table',
  'tbody',
  'td',
  'th',
  'thead',
  'tr',
  'ul',
])

const allowedAttributes = new Set([
  'allow',
  'alt',
  'className',
  'frameBorder',
  'height',
  'href',
  'rel',
  'sandbox',
  'src',
  'target',
  'title',
  'width',
])

const iframeHosts = new Set([
  'bytecode-smoky.vercel.app',
  'codesandbox.io',
  'www.w3schools.com',
  'www.windows11news.com',
])

const styleKeys: Record<string, keyof CSSProperties> = {
  border: 'border',
  borderRadius: 'borderRadius',
  cursor: 'cursor',
  height: 'height',
  overflow: 'overflow',
  width: 'width',
}

function primitive(value: LessonValue | undefined): string | number | boolean | undefined {
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return value
  }
  return undefined
}

function safeStyle(value: LessonValue | undefined): CSSProperties | undefined {
  if (!value || typeof value !== 'object') return undefined

  const style: CSSProperties = {}
  for (const [name, rawValue] of Object.entries(value)) {
    const key = styleKeys[name]
    if (!key || (typeof rawValue !== 'string' && typeof rawValue !== 'number')) {
      continue
    }
    if (
      typeof rawValue === 'string' &&
      /url\s*\(|expression\s*\(/i.test(rawValue)
    ) {
      continue
    }
    Object.assign(style, { [key]: rawValue })
  }
  return style
}

function safeIframeSource(value: LessonValue | undefined): string {
  if (typeof value !== 'string') {
    throw new Error('HTML lesson iframe is missing its source URL')
  }

  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error(`Invalid HTML lesson iframe URL: ${value}`)
  }

  if (url.protocol !== 'https:' || !iframeHosts.has(url.hostname)) {
    throw new Error(`Unapproved HTML lesson iframe URL: ${value}`)
  }
  return url.toString()
}

function safeLink(value: LessonValue | undefined): string | undefined {
  if (typeof value !== 'string') return undefined
  if (value.startsWith('/') || value.startsWith('#')) return value

  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.toString() : undefined
  } catch {
    return undefined
  }
}

function renderNode(node: HtmlLessonNode, key: string): ReactNode {
  if (node.type === 'ExclamationCircleIcon') {
    const className = primitive(node.props.className)
    return (
      <ExclamationCircleIcon
        key={key}
        aria-hidden="true"
        className={typeof className === 'string' ? className : undefined}
      />
    )
  }

  if (node.type === 'CopyBlock') {
    const text = node.children
      .map((child) => (typeof child === 'string' ? child : ''))
      .join('')
    return (
      <pre
        key={key}
        className="my-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-slate-100"
      >
        <code>{text}</code>
      </pre>
    )
  }

  if (node.type === 'Image') {
    const src = primitive(node.props.src)
    const width = primitive(node.props.width)
    const height = primitive(node.props.height)
    const alt = primitive(node.props.alt)
    const className = primitive(node.props.className)
    if (
      typeof src !== 'string' ||
      typeof width !== 'number' ||
      typeof height !== 'number'
    ) {
      throw new Error('Invalid image in HTML lesson JSON')
    }

    return (
      <Image
        key={key}
        src={src}
        width={width}
        height={height}
        alt={typeof alt === 'string' ? alt : ''}
        className={typeof className === 'string' ? className : undefined}
      />
    )
  }

  if (!allowedTags.has(node.type)) {
    throw new Error(`Unsupported HTML lesson element: ${node.type}`)
  }

  const props: Record<string, string | number | boolean | CSSProperties | undefined> = {}
  for (const [name, value] of Object.entries(node.props)) {
    if (name === 'style') {
      props.style = safeStyle(value)
    } else if (node.type === 'iframe' && name === 'src') {
      props.src = safeIframeSource(value)
    } else if (node.type === 'a' && name === 'href') {
      props.href = safeLink(value)
    } else if (allowedAttributes.has(name)) {
      props[name] = primitive(value)
    }
  }

  if (node.type === 'iframe') {
    props.loading = 'lazy'
    props.referrerPolicy = 'strict-origin-when-cross-origin'
  }

  const children = node.children.map((child, index) =>
    typeof child === 'string'
      ? child
      : renderNode(child, `${key}-${index}`)
  )

  return createElement(node.type, { ...props, key }, ...children)
}

export default function HtmlLessonContent({
  content,
}: {
  content: HtmlLessonNode
}) {
  return renderNode(content, 'lesson')
}
