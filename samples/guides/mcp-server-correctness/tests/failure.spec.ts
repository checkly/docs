import { test, expect } from '@gleanwork/mcp-server-tester'

test('a bad argument produces an actionable error', async ({ mcp }) => {
  const result = await mcp.callTool('get-check', { checkId: 'not-a-real-id' })

  expect(result).toBeToolError()
  expect(result).toMatchToolPattern(/not found|invalid|must be/i)
})

test('a missing required argument is rejected', async ({ mcp }) => {
  await expect(mcp.callTool('get-check', {})).rejects.toThrow()
})
