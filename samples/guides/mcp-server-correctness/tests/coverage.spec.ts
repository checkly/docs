import { test, expect } from '@gleanwork/mcp-server-tester'
import { CASES, SKIPPED } from './cases'

test('every tool is tested or deliberately skipped', async ({ mcp }) => {
  const tools = await mcp.listTools()
  const untested = tools
    .map((tool) => tool.name)
    .filter((name) => !(name in CASES) && !(name in SKIPPED))

  expect(
    untested,
    `New tools with no coverage: ${untested.join(', ')}. Add a case to CASES or a reason to SKIPPED.`,
  ).toEqual([])
})
