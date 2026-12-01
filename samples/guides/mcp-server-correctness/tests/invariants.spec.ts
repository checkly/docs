import { test, expect } from '@gleanwork/mcp-server-tester'

test('list-check-results respects its own limit and ordering', async ({ mcp }) => {
  const result = await mcp.callTool('list-check-results', {
    checkId: process.env.CANARY_CHECK_ID!,
    limit: 10,
  })

  const results = (result.structuredContent as { results: Array<{ startedAt: string }> }).results

  expect(results.length).toBeGreaterThan(0)
  expect(results.length).toBeLessThanOrEqual(10)

  const timestamps = results.map((r) => Date.parse(r.startedAt))
  expect(timestamps).toEqual([...timestamps].sort((a, b) => b - a))

  const newest = timestamps[0]
  expect(newest).toBeGreaterThan(Date.now() - 24 * 60 * 60 * 1000)
})
