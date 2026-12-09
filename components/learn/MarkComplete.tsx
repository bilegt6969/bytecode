'use client'

import { useProgress } from './progress-store'

export function MarkComplete({ id }: { id: string }) {
  const { done, toggle } = useProgress()
  const complete = done?.has(id) ?? false
  return (
    <div className="mt-14 flex flex-col items-start gap-3 rounded-card border border-hairline bg-surface p-5 sm:flex-row sm:items-center sm:justify-between print:hidden">
      <p className="text-small text-muted">
        {complete ? 'Энэ хичээлийг дуусгасан гэж тэмдэглэсэн.' : 'Хичээлээ уншаад, жишээнүүдийг өөрөө бичиж үзсэн үү?'}
      </p>
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-pressed={complete}
        disabled={done === null}
        className={complete ? 'btn-ghost shrink-0' : 'btn-primary shrink-0'}
      >
        {complete ? '✓ Дууссан' : 'Дууссан гэж тэмдэглэх'}
      </button>
    </div>
  )
}
