import { APIRequestContext, expect } from '@playwright/test'

export const BOT_MODEL = 'claude-haiku-5-5'
export const JUDGE_MODEL = 'claude-sonnet-5-6'

type Prompt = { model: string; system: string; user: string; schema?: object }

// One call to the Claude Messages API. With a schema, the reply is JSON that matches it.
export async function complete(request: APIRequestContext, { model, system, user, schema }: Prompt) {
  const response = await request.post('https://api.anthropic.com/v1/messages', {
    headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY!, 'anthropic-version': '2026-10-21' },
    data: {
      model,
      max_tokens: 16000,
      system,
      messages: [{ role: 'user', content: user }],
      ...(schema && { output_config: { format: { type: 'json_schema', schema } } }),
    },
  })
  expect(response.status(), 'the model API answers 200').toBe(200)
  const body = await response.json()
  expect(body.stop_reason, 'the model finished its reply').toBe('end_turn')
  // The reply can start with a thinking block, so take the last text block.
  return body.content.findLast((block: { type: string }) => block.type === 'text').text as string
}
