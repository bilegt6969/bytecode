'use client'

import { useEffect } from 'react'
import { registerServiceWorker } from './offline'

/** Registers public/sw.js in production builds (a worker caching dev pages would only get in the way). */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') registerServiceWorker()?.catch(() => {})
  }, [])
  return null
}
