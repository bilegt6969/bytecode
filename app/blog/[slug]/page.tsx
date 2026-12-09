import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDateMn, getPost, posts } from '@/lib/blog/posts'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  return post
    ? {
        ...pageMetadata({ title: post.title, description: post.summary, path: `/blog/${post.slug}`, type: 'article' }),
        openGraph: {
          type: 'article',
          publishedTime: post.date,
          title: post.title,
          description: post.summary,
          url: `/blog/${post.slug}`,
          siteName: 'Bytecode',
          locale: 'mn_MN',
        },
      }
    : {}
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return (
    <article className="mx-auto max-w-prose px-4 pb-8 pt-16 sm:px-6 sm:pt-24">
      <Link href="/blog" className="text-small text-muted hover:text-fg">
        ← Блог
      </Link>
      <p className="mt-8 font-mono text-small text-faint">
        <time dateTime={post.date}>{formatDateMn(post.date)}</time> · {post.author}
      </p>
      <h1 className="mt-3 text-title">{post.title}</h1>
      <p className="mt-5 text-lead text-muted">{post.summary}</p>
      <div className="prose-post mt-10 border-t border-hairline pt-8">{post.body}</div>
    </article>
  )
}
