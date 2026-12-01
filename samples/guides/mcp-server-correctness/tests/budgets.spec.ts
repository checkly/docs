import { test, expect } from '@gleanwork/mcp-server-tester'

test('whoami stays inside its latency and size budget', async ({ mcp }) => {
  const startedAt = Date.now()
  const result = await mcp.callTool('whoami', {})
  const elapsed = Date.now() - startedAt

  expect(elapsed).toBeLessThan(3000)
  expect(result).toHaveToolResponseSize({ maxBytes: 50_000 })
})
