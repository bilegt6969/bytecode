import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

type GitHubProjectPayload = {
  repoName: string
  code: string
  description?: string
}

function isGitHubProjectPayload(payload: unknown): payload is GitHubProjectPayload {
  if (typeof payload !== 'object' || payload === null || !('repoName' in payload) || !('code' in payload)) {
    return false
  }

  return (
    typeof payload.repoName === 'string' &&
    /^[A-Za-z0-9._-]{1,100}$/.test(payload.repoName) &&
    typeof payload.code === 'string' &&
    payload.code.length <= 500_000 &&
    (!('description' in payload) ||
      payload.description === undefined ||
      typeof payload.description === 'string')
  )
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Sign in with GitHub to export a project.' }, { status: 401 })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!isGitHubProjectPayload(payload)) {
    return NextResponse.json({ error: 'Invalid project details.' }, { status: 400 })
  }

  const account = await prisma.account.findFirst({
    where: { userId: session.user.id, provider: 'github' },
    select: { access_token: true },
  })

  if (!account?.access_token) {
    return NextResponse.json(
      { error: 'Reconnect your GitHub account to grant repository access.' },
      { status: 403 }
    )
  }

  const { repoName, code } = payload
  const description =
    typeof payload.description === 'string'
      ? payload.description.slice(0, 350)
      : 'Boss Project: created with Bytecode'
  const authorization = `Bearer ${account.access_token}`

  try {
    const response = await fetch('https://api.github.com/user/repos', {
      method: 'POST',
      headers: {
        Authorization: authorization,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: repoName,
        description,
        private: false,
      }),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: 'GitHub could not create the repository. Check the name and permissions.' },
        { status: response.status >= 400 && response.status < 500 ? response.status : 502 }
      )
    }

    const repo = await response.json()
    if (
      typeof repo.full_name !== 'string' ||
      typeof repo.html_url !== 'string'
    ) {
      return NextResponse.json(
        { error: 'GitHub returned an invalid repository response.' },
        { status: 502 }
      )
    }

    const createFileResponse = await fetch(
      `https://api.github.com/repos/${repo.full_name}/contents/main.py`,
      {
        method: 'PUT',
        headers: {
          Authorization: authorization,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: 'Initial commit from Bytecode',
          content: Buffer.from(code).toString('base64'),
        }),
      }
    )

    if (!createFileResponse.ok) {
      return NextResponse.json(
        { error: 'Repository was created, but the code file could not be uploaded.', repoUrl: repo.html_url },
        { status: 502 }
      )
    }

    const readmeContent = `# ${repoName}

This project was created as part of the Bytecode learning platform.

## Description
${description}

## How to Run
\`\`\`bash
python main.py
\`\`\`

## About Bytecode
Bytecode is Mongolia's first 100% free coding platform. Learn more at [bytecode.mn](https://bytecode.mn)
`

    const readmeResponse = await fetch(
      `https://api.github.com/repos/${repo.full_name}/contents/README.md`,
      {
      method: 'PUT',
      headers: {
        Authorization: authorization,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Add README',
        content: Buffer.from(readmeContent).toString('base64'),
      }),
      }
    )

    if (!readmeResponse.ok) {
      return NextResponse.json(
        { error: 'Repository and code were created, but the README could not be uploaded.', repoUrl: repo.html_url },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      repoUrl: repo.html_url,
      repoName: repo.full_name,
    })
  } catch (error) {
    console.error('GitHub repo creation error:', error)
    return NextResponse.json(
      { error: 'GitHub is temporarily unavailable. Please try again.' },
      { status: 502 }
    )
  }
}
