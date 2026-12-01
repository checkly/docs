import { test, expect } from '@gleanwork/mcp-server-tester'

test('MCP and REST agree about the canary check', async ({ mcp, request }) => {
  const checkId = process.env.CANARY_CHECK_ID!

  const viaMcp = await mcp.callTool('get-check', { checkId })
  const viaRest = await request.get(`https://api.checklyhq.com/v1/checks/${checkId}`, {
    headers: {
      Authorization: `Bearer ${process.env.CHECKLY_API_KEY!}`,
      'X-Checkly-Account': process.env.CHECKLY_ACCOUNT_ID!,
    },
  })

  expect(viaRest.status()).toBe(200)
  const rest = await viaRest.json()

  expect(viaMcp.structuredContent).toMatchObject({
    id: rest.id,
    name: rest.name,
    activated: rest.activated,
  })
})
