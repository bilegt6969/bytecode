import type { Metadata } from 'next'
import Link from 'next/link'
import { formatDateMn, sortedPosts } from '@/lib/blog/posts'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Блог',
  description: 'Bytecode-ийн хөгжүүлэлт, заах арга, суралцахуйн шинжлэх ухааны тухай тэмдэглэлүүд.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-[52rem] px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <h1 className="text-display">
        Блог.
        <span className="block text-faint">Юу хийж, юу сурч байна.</span>
      </h1>
      <ul className="mt-14 border-t border-hairline">
        {sortedPosts.map((p) => (
          <li key={p.slug} className="border-b border-hairline">
            <Link href={`/blog/${p.slug}`} className="group block py-7">
              <p className="font-mono text-small text-faint">
                <time dateTime={p.date}>{formatDateMn(p.date)}</time> · {p.tags.join(', ')}
              </p>
              <h2 className="mt-2 text-h2 transition-colors group-hover:text-white">{p.title}</h2>
              <p className="mt-2 text-body text-muted">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
