import { defineConfig } from 'checkly'

export default defineConfig({
  projectName: 'Docs guide: MCP server correctness',
  logicalId: 'docs-guide-mcp-server-correctness',
  checks: {
    tags: ['mcp'],
    checkMatch: '**/__checks__/**/*.check.ts',
  },
  cli: {
    runLocation: 'eu-west-1',
  },
})
