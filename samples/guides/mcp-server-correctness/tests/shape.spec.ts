import { test, expect } from '@gleanwork/mcp-server-tester'
import { z } from 'zod'

const WhoamiOutput = z.object({
  userId: z.string(),
  defaultAccountId: z.string().nullable(),
  accounts: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        role: z.string(),
      }),
    )
    .min(1),
  scopes: z.array(z.string()),
})

test('whoami returns the declared shape', async ({ mcp }) => {
  const result = await mcp.callTool('whoami', {})

  expect(result).not.toBeToolError()
  expect(result).toMatchToolSchema(WhoamiOutput)
})
