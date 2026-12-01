import { MultiStepCheck, Frequency, RetryStrategyBuilder } from 'checkly/constructs'
import * as path from 'path'

new MultiStepCheck('mcp-oauth-discovery', {
  name: 'MCP OAuth discovery',
  // Discovery metadata changes when someone changes it, not minute to minute.
  frequency: Frequency.EVERY_30M,
  locations: ['us-east-1', 'eu-west-1'],
  retryStrategy: RetryStrategyBuilder.fixedStrategy({
    maxRetries: 2,
    baseBackoffSeconds: 30,
    sameRegion: false,
  }),
  environmentVariables: [{ key: 'MCP_URL', value: 'https://api.checklyhq.com/mcp' }],
  code: {
    entrypoint: path.join(__dirname, 'mcp-oauth-discovery.spec.ts'),
  },
})
