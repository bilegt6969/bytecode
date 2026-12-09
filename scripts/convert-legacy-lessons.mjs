// One-off migration: converts the legacy lesson sources into the unified
// curriculum format in content/curriculum/*.json.
//   - HTML lessons: data/html-lessons.json (element tree)
//   - CSS / JavaScript lessons: app/cources/<course>/<slug>/Feed.tsx (+ Urls.js)
// Run with: node scripts/convert-legacy-lessons.mjs
// NOTE: one-off. The legacy sources were deleted after conversion; to re-run,
// check out commit 7828dba ("Remove unused IELTS/SAT components and images").
// The converter also verifies that no lesson text was lost (see verifyText).
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ts = require('typescript')
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')

// ---------------------------------------------------------------------------
// 1. Source → generic element tree { type, props, children }
// ---------------------------------------------------------------------------

const ENTITIES = { quot: '"', apos: "'", amp: '&', lt: '<', gt: '>', nbsp: ' ' }
function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m)
}

// Mirrors React/Babel JSX whitespace rules for text children.
function cleanJsxText(raw) {
  const lines = raw.split(/\r\n|\n|\r/)
  let last = 0
  lines.forEach((line, i) => { if (/[^ \t]/.test(line)) last = i })
  let out = ''
  lines.forEach((line, i) => {
    const isFirst = i === 0
    const isLast = i === lines.length - 1
    let trimmed = line.replace(/\t/g, ' ')
    if (!isFirst) trimmed = trimmed.replace(/^[ ]+/, '')
    if (!isLast) trimmed = trimmed.replace(/[ ]+$/, '')
    if (trimmed) {
      if (i !== last) trimmed += ' '
      out += trimmed
    }
  })
  return decodeEntities(out)
}

function iframeFromHtml(html) {
  const src = /src=\\?"([^"\\]+)\\?"/.exec(html)?.[1]
  if (!src) throw new Error(`No iframe src in: ${html.slice(0, 80)}`)
  return { type: 'iframe', props: { src }, children: [] }
}

function loadUrls(dir) {
  const file = path.join(dir, 'Urls.js')
  if (!fs.existsSync(file)) return []
  const text = fs.readFileSync(file, 'utf8')
  return [...text.matchAll(/"Url":\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1])
}

function evalString(node, vars) {
  if (!node) return undefined
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isIdentifier(node)) return vars.get(node.text)
  if (ts.isJsxExpression(node)) return evalString(node.expression, vars)
  return undefined
}

function tsxToTree(file) {
  const dir = path.dirname(file)
  const urls = loadUrls(dir)
  const src = fs.readFileSync(file, 'utf8')
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

  const vars = new Map()
  const collectVars = (n) => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) {
      const value = evalString(n.initializer, vars)
      if (typeof value === 'string') vars.set(n.name.text, value)
    }
    ts.forEachChild(n, collectVars)
  }
  collectVars(sf)

  let rootElement
  const findReturn = (n) => {
    if (!rootElement && ts.isReturnStatement(n) && n.expression) {
      let e = n.expression
      while (ts.isParenthesizedExpression(e)) e = e.expression
      if (ts.isJsxElement(e) || ts.isJsxFragment(e) || ts.isJsxSelfClosingElement(e)) rootElement = e
    }
    ts.forEachChild(n, findReturn)
  }
  findReturn(sf)
  if (!rootElement) throw new Error(`No JSX root in ${file}`)

  const convert = (n) => {
    if (ts.isJsxText(n)) {
      const text = cleanJsxText(n.text)
      return text ? text : null
    }
    if (ts.isJsxExpression(n)) {
      if (!n.expression) return null
      const value = evalString(n.expression, vars)
      if (typeof value === 'string') return value
      throw new Error(`Unsupported JSX expression in ${file}: ${n.getText()}`)
    }
    const opening = ts.isJsxElement(n) ? n.openingElement : n
    const type = ts.isJsxFragment(n) ? 'div' : opening.tagName.getText()
    const props = {}
    if (!ts.isJsxFragment(n)) {
      for (const p of opening.attributes.properties) {
        if (!p.name) continue
        const name = p.name.getText()
        if (name === 'dangerouslySetInnerHTML') {
          const m = /collectedData\[(\d+)\]\.Url/.exec(p.getText())
          if (!m || urls[Number(m[1])] === undefined) throw new Error(`Unresolved embed in ${file}: ${p.getText()}`)
          return iframeFromHtml(urls[Number(m[1])])
        }
        if (!p.initializer) { props[name] = true; continue }
        if (ts.isStringLiteral(p.initializer)) { props[name] = p.initializer.text; continue }
        const value = evalString(p.initializer, vars)
        if (typeof value === 'string') props[name] = value
        else if (ts.isJsxExpression(p.initializer) && p.initializer.expression && ts.isNumericLiteral(p.initializer.expression)) props[name] = Number(p.initializer.expression.text)
      }
    }
    const children = ts.isJsxSelfClosingElement(n) ? [] : n.children.map(convert).filter((c) => c !== null)
    return { type, props, children }
  }
  return convert(rootElement)
}

// ---------------------------------------------------------------------------
// 2. Generic tree → blocks
// ---------------------------------------------------------------------------

const BLOCK_CONTAINERS = new Set(['div', 'section', 'main', 'article'])
const HEADINGS = new Set(['h1', 'h2', 'h3', 'h4'])
const INLINE_CODE = new Set(['code', 'span', 'kbd'])

function plainText(node) {
  if (typeof node === 'string') return node
  if (node.type === 'br') return '\n'
  return node.children.map(plainText).join('')
}

function normalizeSpaces(text) {
  return text.replace(/[ \t ]+/g, ' ')
}

function toInlines(children) {
  const out = []
  const push = (inline) => {
    const prev = out[out.length - 1]
    if (inline.type === 'text' && prev?.type === 'text') prev.text += inline.text
    else out.push(inline)
  }
  for (const child of children) {
    if (typeof child === 'string') { push({ type: 'text', text: normalizeSpaces(child) }); continue }
    if (child.type === 'br') { push({ type: 'break' }); continue }
    if (child.type === 'strong' || child.type === 'b') { push({ type: 'strong', text: normalizeSpaces(plainText(child)) }); continue }
    if (child.type === 'em' || child.type === 'i') { push({ type: 'text', text: normalizeSpaces(plainText(child)) }); continue }
    if (child.type === 'a') {
      push({ type: 'link', href: String(child.props.href ?? ''), text: normalizeSpaces(plainText(child)).trim() })
      continue
    }
    if (INLINE_CODE.has(child.type)) {
      const text = plainText(child).replace(/\s+/g, ' ').trim()
      if (text) push({ type: 'code', text })
      continue
    }
    if (child.type === 'ExclamationCircleIcon') continue
    // Anything else inline: keep its text.
    push({ type: 'text', text: normalizeSpaces(plainText(child)) })
  }
  // Trim edges, drop empty text nodes.
  if (out[0]?.type === 'text') out[0].text = out[0].text.replace(/^\s+/, '')
  const last = out[out.length - 1]
  if (last?.type === 'text') last.text = last.text.replace(/\s+$/, '')
  return out.filter((i) => i.type !== 'text' || i.text !== '')
}

function inlinesText(inlines) {
  return inlines.map((i) => (i.type === 'break' ? ' ' : i.text)).join('')
}

function dedent(code) {
  const lines = code.replace(/\t/g, '  ').split('\n')
  while (lines.length && !lines[0].trim()) lines.shift()
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop()
  const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length))
  return lines.map((l) => l.slice(Number.isFinite(indent) ? indent : 0).replace(/\s+$/, '')).join('\n')
}

function embedFrom(src) {
  let url
  try { url = new URL(src) } catch { throw new Error(`Bad embed URL ${src}`) }
  if (url.protocol !== 'https:') throw new Error(`Non-https embed ${src}`)
  return { type: 'embed', provider: url.hostname.replace(/^www\./, ''), src: url.toString() }
}

function treeToBlocks(tree) {
  const blocks = []
  let pending = [] // inline children waiting to become a paragraph
  let pendingItems = [] // stray <li> elements waiting to become a list

  const flushParagraph = () => {
    const inlines = toInlines(pending)
    pending = []
    if (inlines.length) blocks.push({ type: 'paragraph', content: inlines })
  }
  const flushList = () => {
    if (pendingItems.length) blocks.push({ type: 'list', ordered: false, items: pendingItems })
    pendingItems = []
  }
  const flush = () => { flushParagraph(); flushList() }

  const listItems = (node) => node.children
    .filter((c) => typeof c !== 'string' || c.trim())
    .map((c) => (typeof c === 'string' ? toInlines([c]) : toInlines(c.type === 'li' ? c.children : [c])))
    .filter((inl) => inl.length)

  const visit = (node) => {
    if (typeof node === 'string') { flushList(); pending.push(node); return }
    const { type } = node
    if (type === 'li') { flushParagraph(); const inl = toInlines(node.children); if (inl.length) pendingItems.push(inl); return }
    if (type !== 'li') flushList()

    if (HEADINGS.has(type)) {
      flushParagraph()
      const text = normalizeSpaces(plainText(node)).replace(/\s+/g, ' ').trim()
      if (text) blocks.push({ type: 'heading', text })
      return
    }
    if (type === 'p') {
      flushParagraph()
      const inlines = toInlines(node.children)
      if (inlines.length) blocks.push({ type: 'paragraph', content: inlines })
      return
    }
    if (type === 'ul' || type === 'ol') {
      flushParagraph()
      const items = listItems(node)
      if (items.length) blocks.push({ type: 'list', ordered: type === 'ol', items })
      return
    }
    if (type === 'iframe') { flushParagraph(); blocks.push(embedFrom(String(node.props.src))); return }
    if (type === 'CopyBlock' || type === 'pre') {
      flushParagraph()
      const code = dedent(type === 'CopyBlock' ? String(node.props.text ?? plainText(node)) : plainText(node))
      if (code.trim()) blocks.push({ type: 'code', language: String(node.props.language ?? 'html'), code })
      return
    }
    if (type === 'Image' || type === 'img') {
      flushParagraph()
      blocks.push({
        type: 'image',
        src: String(node.props.src),
        alt: String(node.props.alt ?? ''),
        width: typeof node.props.width === 'number' ? node.props.width : undefined,
        height: typeof node.props.height === 'number' ? node.props.height : undefined,
      })
      return
    }
    if (type === 'table') {
      flushParagraph()
      const rows = []
      const walkRows = (n) => {
        if (typeof n === 'string') return
        if (n.type === 'tr') rows.push({ header: n.children.some((c) => typeof c !== 'string' && c.type === 'th'), cells: n.children.filter((c) => typeof c !== 'string').map((c) => toInlines(c.children)) })
        else n.children.forEach(walkRows)
      }
      walkRows(node)
      const head = rows.find((r) => r.header)
      blocks.push({ type: 'table', head: head ? head.cells : [], rows: rows.filter((r) => r !== head).map((r) => r.cells) })
      return
    }
    if (BLOCK_CONTAINERS.has(type)) {
      const hasIcon = node.children.some((c) => typeof c !== 'string' && c.type === 'ExclamationCircleIcon')
      if (hasIcon) {
        flushParagraph()
        const inner = treeToBlocks({ type: 'div', props: {}, children: node.children.filter((c) => typeof c === 'string' || c.type !== 'ExclamationCircleIcon') })
        const content = inner.flatMap((b) => (b.type === 'paragraph' ? [b.content] : []))
        const otherBlocks = inner.filter((b) => b.type !== 'paragraph')
        if (content.length) blocks.push({ type: 'note', content: content.flatMap((c, i) => (i ? [{ type: 'break' }, ...c] : c)) })
        blocks.push(...otherBlocks)
        return
      }
      flushParagraph()
      node.children.forEach(visit)
      flush()
      return
    }
    // Inline-level element appearing between blocks.
    pending.push(node)
  }

  visit(tree)
  flush()
  return blocks
}

// ---------------------------------------------------------------------------
// 3. Fidelity check: every visible character of the source must survive.
// ---------------------------------------------------------------------------

function sourceText(node) {
  if (typeof node === 'string') return node
  if (node.type === 'iframe') return ''
  if (node.type === 'CopyBlock') return String(node.props.text ?? plainText(node))
  if (node.type === 'Image') return ''
  return node.children.map(sourceText).join('')
}

function blockText(block) {
  switch (block.type) {
    case 'heading': return block.text
    case 'paragraph': case 'note': return inlinesText(block.content)
    case 'list': return block.items.map(inlinesText).join('')
    case 'code': return block.code
    case 'table': return [...block.head, ...block.rows.flat()].map(inlinesText).join('')
    default: return ''
  }
}

const squash = (t) => t.replace(/\s+/g, '')
function verifyText(id, tree, blocks) {
  const expected = squash(sourceText(tree))
  const actual = squash(blocks.map(blockText).join(''))
  if (expected !== actual) {
    let i = 0
    while (i < expected.length && expected[i] === actual[i]) i++
    throw new Error(`Text mismatch in ${id} at ${i}:\n expected …${expected.slice(i, i + 60)}\n actual   …${actual.slice(i, i + 60)}`)
  }
}

// ---------------------------------------------------------------------------
// 4. Assemble courses
// ---------------------------------------------------------------------------

function sidebarOrder(file) {
  const text = fs.readFileSync(path.join(root, file), 'utf8')
  return [...text.matchAll(/href=['"]\.\.\/[a-z]+\/([a-z-]+)['"][^>]*>([^<]+)</g)].map((m) => ({ slug: m[1], nav: m[2].trim() }))
}

// Editorial fixes applied after the fidelity check (documented, deliberate).
const TITLE_OVERRIDES = {
  'js-introduction': 'JS Танилцуулга /Introduction/', // first heading is a sentence, not a title
  'css-overflow': 'CSS Халих /Overflow/', // typo "Owerflow"
}
const KEEP_FIRST_HEADING = new Set(['js-introduction'])
const IMAGE_FIXES = {
  // Host moved (HTTP 301).
  'https://www.washington.edu/accesscomputing/webd2/student/unit3/images/boxmodel.gif':
    'https://projects.accesscomputing.uw.edu/webd2/student/unit3/images/boxmodel.gif',
  // Hosts no longer respond (checked 2026-12-09); image is dropped.
  'http://www.abcd.mn/static/img/html/celsius.png': null,
  'https://www.windows11news.com/wp-content/uploads/2021/10/notepad_icon.png': null,
  // Replaced by a native annotated diagram.
  'http://www.abcd.mn/static/csss/CSS-Syntax.jpg': { type: 'diagram', id: 'css-syntax' },
}

function splitTitle(raw) {
  const m = /^(.*?)\s*\/([^/]+)\/\s*$/.exec(raw)
  return m ? { title: m[1].trim(), term: m[2].trim() } : { title: raw.trim(), term: undefined }
}

function finishLesson(id, legacyPath, navTitle, tree) {
  const blocks = treeToBlocks(tree)
  verifyText(id, tree, blocks)
  const first = blocks.findIndex((b) => b.type === 'heading')
  const rawTitle = TITLE_OVERRIDES[id] ?? (first >= 0 ? blocks[first].text : navTitle)
  const body = first >= 0 && !KEEP_FIRST_HEADING.has(id) ? blocks.filter((_, i) => i !== first) : blocks
  const fixed = body.flatMap((b) => {
    if (b.type !== 'image' || !(b.src in IMAGE_FIXES)) return [b]
    const fix = IMAGE_FIXES[b.src]
    if (fix === null) return []
    return typeof fix === 'string' ? [{ ...b, src: fix }] : [fix]
  })
  const { title, term } = splitTitle(rawTitle)
  return { slug: id, title, term, navTitle, legacyPath, blocks: fixed }
}

function buildTsxCourse(course, sidebarFile) {
  const dir = path.join(root, 'app/cources', course)
  const existing = new Set(fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, 'Feed.tsx'))))
  const order = sidebarOrder(sidebarFile).filter((o) => existing.has(o.slug))
  const listed = new Set(order.map((o) => o.slug))
  for (const slug of [...existing].sort()) if (!listed.has(slug)) order.push({ slug, nav: slug })
  return order
    .map(({ slug, nav }) => {
      const tree = tsxToTree(path.join(dir, slug, 'Feed.tsx'))
      return finishLesson(slug, `/cources/${course}/${slug}`, nav, tree)
    })
    // Stub pages with no lesson content (e.g. js-number renders only "Feed").
    .filter((lesson) => squash(lesson.blocks.map(blockText).join('')).length > 40)
}

function buildHtmlCourse() {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'data/html-lessons.json'), 'utf8'))
  return data
    .sort((a, b) => a.order - b.order)
    .map((l) => finishLesson(l.id, `/cources/html/${l.id}`, l.navigationTitle, l.content))
}

const courses = {
  html: buildHtmlCourse(),
  css: buildTsxCourse('css', 'components/dashbar-css.tsx'),
  javascript: buildTsxCourse('javascript', 'components/dashbar-js.tsx'),
}

const outDir = path.join(root, 'content/curriculum')
fs.mkdirSync(outDir, { recursive: true })
for (const [course, lessons] of Object.entries(courses)) {
  fs.writeFileSync(path.join(outDir, `${course}.lessons.json`), JSON.stringify(lessons, null, 2) + '\n')
  const counts = lessons.reduce((acc, l) => { l.blocks.forEach((b) => { acc[b.type] = (acc[b.type] || 0) + 1 }); return acc }, {})
  console.log(course, lessons.length, 'lessons', JSON.stringify(counts))
}
