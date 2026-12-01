import { defineConfig } from '@playwright/test'
import type { HttpMCPConfig } from '@gleanwork/mcp-server-tester'

// `mcpConfig` is read from `project.use` by the tester's `mcp` fixture.
// Playwright does not know the key, so declare it on `defineConfig`.
export default defineConfig<{ mcpConfig: HttpMCPConfig }>({
  testDir: './tests',
  retries: process.env.CHECKLY === '1' ? 1 : 0,
  use: {
    mcpConfig: {
      transport: 'http',
      serverUrl: process.env.MCP_URL!,
      // A pre-acquired token. Without it the fixture looks for credentials
      // stored by `mcp-server-tester login`, which a scheduled check never has.
      auth: { accessToken: process.env.MCP_TOKEN! },
      headers: { 'X-Checkly-Account': process.env.CHECKLY_ACCOUNT_ID! },
      requestTimeoutMs: 30_000,
    },
  },
})
