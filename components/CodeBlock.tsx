import type { CSSProperties } from 'react'

export interface CodeTheme {
  backgroundColor: string
  color: string
}

export const a11yDark: CodeTheme = {
  backgroundColor: '#1e1e1e',
  color: '#f8f8f2',
}

export const dracula: CodeTheme = {
  backgroundColor: '#282a36',
  color: '#f8f8f2',
}

export const monokai: CodeTheme = {
  backgroundColor: '#272822',
  color: '#f8f8f2',
}

export function CopyBlock({
  text,
  language,
  showLineNumbers,
  wrapLines,
  theme = dracula,
}: {
  text: string
  language?: string
  showLineNumbers?: boolean | string
  wrapLines?: boolean
  theme?: CodeTheme
}) {
  const lines = text.split('\n')
  const style: CSSProperties = {
    backgroundColor: theme.backgroundColor,
    color: theme.color,
    whiteSpace: wrapLines ? 'pre-wrap' : 'pre',
  }

  return (
    <div
      className="my-4 overflow-x-auto rounded-lg"
      role="region"
      aria-label={language ? `${language} code example` : 'Code example'}
    >
      <pre className="m-0 p-4 text-sm leading-6" style={style}>
        {showLineNumbers ? (
          lines.map((line, index) => (
            <span className="block" key={index}>
              <span aria-hidden="true" className="mr-4 select-none opacity-50">
                {index + 1}
              </span>
              {line || '\u00a0'}
            </span>
          ))
        ) : (
          <code>{text}</code>
        )}
      </pre>
    </div>
  )
}
