import './globals.css'
import Navbar from './Navbar'
import {Analytics} from '@vercel/analytics/react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bytecode',
  description: 'Learn programming with interactive lessons and projects.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
})  {
  return (
    <html lang="en">
      <body className='bg-black text-white'>
        <Navbar/>
        <main className='max-w-screen-xl mx-auto'>
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  )
}




