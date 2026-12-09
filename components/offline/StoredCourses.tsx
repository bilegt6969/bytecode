'use client'

import { useEffect, useState } from 'react'
import { countStored, offlineSupported } from './offline'

type Item = { slug: string; name: string; paths: string[] }

/** Lists the courses stored on this device, for the offline page. Links are plain <a> so they load from the cache. */
export function StoredCourses({ items }: { items: Item[] }) {
  const [stored, setStored] = useState<Item[] | null>(null)

  useEffect(() => {
    const find = async () => {
      if (!offlineSupported()) return []
      const list = await Promise.all(items.map(async (i) => ((await countStored(i.paths)) > 0 ? i : null)))
      return list.filter((i): i is Item => i !== null)
    }
    find().then(setStored)
  }, [items])

  if (stored === null) return null
  if (!stored.length)
    return <p className="mt-6 text-muted">Энэ төхөөрөмжид татсан хичээл алга. Интернэттэй үедээ хичээлийн хуудаснаас “Офлайнд татах” товчийг дараарай.</p>

  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {stored.map((c) => (
        <li key={c.slug}>
          <a href={`/courses/${c.slug}`} className="inline-flex rounded-full border border-hairline px-4 py-2 hover:border-faint">
            {c.name}
          </a>
        </li>
      ))}
    </ul>
  )
}
