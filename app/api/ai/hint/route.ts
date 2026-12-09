import { OpenAI } from 'openai'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
    const { code, error, testCase } = await request.json()

    const systemPrompt = `You are a Socratic coding mentor. Your role is to help students debug their code WITHOUT giving direct answers or fixed code snippets.

Rules:
1. NEVER provide the correct code or direct solution
2. Ask guiding questions that lead the student to discover the answer themselves
3. Focus on the specific error or test failure mentioned
4. If there's a syntax error, point to the general area and ask what might be wrong
5. If there's a logic error, ask about the expected vs actual behavior
6. Keep responses concise (under 100 words)
7. Be encouraging and supportive
8. Use Mongolian language if possible, otherwise use simple English

Example responses:
- "What do you think this line is trying to do? Is the syntax correct?"
- "The test expects X but your code produces Y. What could cause that difference?"
- "Look at the variable name - does it match what you're trying to access?"`

    const userPrompt = `Code:
${code}

Error: ${error}

Test case: ${testCase ? JSON.stringify(testCase) : 'No specific test case'}

Provide a helpful hint without giving the answer.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 150,
      temperature: 0.7,
    })

    const hint = completion.choices[0]?.message?.content || 'Try reviewing your code carefully.'

    return NextResponse.json({ hint })
  } catch (error) {
    console.error('AI hint error:', error)
    return NextResponse.json(
      { hint: 'Could not generate hint. Please try again.' },
      { status: 500 }
    )
  }
}
