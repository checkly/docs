import { PlaywrightCheck, Frequency } from 'checkly/constructs'
import { secret } from 'checkly/util'

new PlaywrightCheck('mcp-server-correctness', {
  name: 'MCP server correctness',
  // Correctness checks do real work against real data. A contract snapshot
  // does not need testing every five minutes.
  frequency: Frequency.EVERY_30M,
  locations: ['us-east-1', 'eu-west-1'],
  playwrightConfigPath: '../playwright.config.ts',
  installCommand: 'npm ci',
  environmentVariables: [
    { key: 'MCP_URL', value: 'https://api.checklyhq.com/mcp' },
    { key: 'MCP_TOKEN', value: secret('MCP_TOKEN'), secret: true },
    { key: 'CHECKLY_ACCOUNT_ID', value: secret('CHECKLY_ACCOUNT_ID'), secret: true },
    { key: 'CHECKLY_API_KEY', value: secret('CHECKLY_API_KEY'), secret: true },
    { key: 'CANARY_CHECK_ID', value: secret('CANARY_CHECK_ID'), secret: true },
  ],
})
