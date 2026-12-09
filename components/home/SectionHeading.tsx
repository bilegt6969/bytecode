/** Centered section opener: optional step number, a two-tone title, optional lead. */
export function SectionHeading({
  id,
  step,
  title,
  quiet,
  lead,
  size = 'display',
}: {
  id: string
  step?: string
  title: string
  quiet: string
  lead?: React.ReactNode
  size?: 'display' | 'title'
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {step && <p className="eyebrow-number" aria-hidden="true">{step}</p>}
      <h2 id={id} className={`${size === 'display' ? 'text-display' : 'text-title'} ${step ? 'mt-4' : ''}`}>
        {title}
        <span className="block text-faint">{quiet}</span>
      </h2>
      {lead && <p className="mx-auto mt-6 max-w-xl text-lead text-muted">{lead}</p>}
    </div>
  )
}
