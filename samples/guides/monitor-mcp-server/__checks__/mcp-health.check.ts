import { MultiStepCheck, Frequency } from 'checkly/constructs'
import { secret } from 'checkly/util'
import * as path from 'path'

new MultiStepCheck('mcp-server-health', {
  name: 'MCP server health',
  frequency: Frequency.EVERY_5M,
  locations: ['us-east-1', 'eu-west-1', 'ap-southeast-1'],
  environmentVariables: [
    { key: 'MCP_URL', value: 'https://api.checklyhq.com/mcp' },
    { key: 'MCP_TOKEN', value: secret('MCP_TOKEN'), secret: true },
    { key: 'CHECKLY_ACCOUNT_ID', value: secret('CHECKLY_ACCOUNT_ID'), secret: true },
  ],
  code: {
    entrypoint: path.join(__dirname, 'mcp-health.spec.ts'),
  },
})
