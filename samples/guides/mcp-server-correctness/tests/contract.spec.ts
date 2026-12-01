import { test, expect } from '@gleanwork/mcp-server-tester'

test('tool contract has not drifted', async ({ mcp }) => {
  const tools = await mcp.listTools()

  const contract = tools
    .map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
      outputSchema: tool.outputSchema,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  expect(JSON.stringify(contract, null, 2)).toMatchSnapshot('tool-contract.json')
})
