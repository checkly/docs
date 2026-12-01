import { test, expect } from '@gleanwork/mcp-server-tester'
import { CASES } from './cases'

test('structuredContent conforms to each declared outputSchema', async ({ mcp }) => {
  const tools = await mcp.listTools()
  const withSchema = tools.filter((tool) => tool.outputSchema)

  for (const tool of withSchema) {
    const testCase = CASES[tool.name]
    if (!testCase) continue

    const result = await mcp.callTool(tool.name, testCase.args)
    expect(
      result.structuredContent,
      `${tool.name} returned no structuredContent`,
    ).toBeDefined()
    // Validate result.structuredContent against tool.outputSchema here with a
    // JSON Schema validator of your choice.
  }
})
