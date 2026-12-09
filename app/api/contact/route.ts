import { NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/app/lib/mongodb'
import Contact from '@/app/models/contact'

// Public contact form. Validates input, stores it in the existing MongoDB collection.
const schema = z.object({
  fullname: z.string().trim().min(2).max(50),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(5000),
})

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ success: false }, { status: 400 })
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ success: false }, { status: 400 })

  try {
    await connectDB()
    await Contact.create(parsed.data)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
