import { APIRequestContext, expect } from '@playwright/test'

export const BOT_MODEL = 'gpt-6-luna'
export const JUDGE_MODEL = 'gpt-6.2-sol'

type Prompt = { model: string; system: string; user: string; schema?: object }

// One call to the OpenAI Chat Completions API. With a schema, the reply is JSON that matches it.
export async function complete(request: APIRequestContext, { model, system, user, schema }: Prompt) {
  const response = await request.post('https://api.openai.com/v1/chat/completions', {
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    data: {
      model,
      messages: [{ role: 'developer', content: system }, { role: 'user', content: user }],
      ...(schema && { response_format: { type: 'json_schema', json_schema: { name: 'verdict', strict: true, schema } } }),
    },
  })
  expect(response.status(), 'the model API answers 200').toBe(200)
  const { message, finish_reason } = (await response.json()).choices[0]
  expect(finish_reason, 'the model finished its reply').toBe('stop')
  return message.content as string
}
