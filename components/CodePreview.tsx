'use client'

import React, { useRef, useEffect } from 'react'

interface CodePreviewProps {
  html: string
  css: string
  js: string
}

export default function CodePreview({ html, css, js }: CodePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const document = iframe.contentDocument
    if (!document) return

    const combinedCode = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>${js}<\/script>
        </body>
      </html>
    `

    document.open()
    document.write(combinedCode)
    document.close()
  }, [html, css, js])

  return (
    <div className="w-full h-full border border-gray-700 rounded-lg overflow-hidden bg-white">
      <iframe
        ref={iframeRef}
        title="Code Preview"
        className="w-full h-full"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  )
}
