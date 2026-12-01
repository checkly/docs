import { test, expect } from '@gleanwork/mcp-server-tester'

test('get-check returns the canary check', async ({ mcp }) => {
  const result = await mcp.callTool('get-check', { checkId: process.env.CANARY_CHECK_ID! })

  expect(result).not.toBeToolError()
  expect(result.structuredContent).toMatchObject({
    id: process.env.CANARY_CHECK_ID,
    name: 'docs-canary-do-not-delete',
    activated: true,
  })
})
