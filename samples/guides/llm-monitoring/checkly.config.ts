import { defineConfig } from 'checkly'
import { Frequency } from 'checkly/constructs'

export default defineConfig({
  projectName: 'Docs guide: Monitor an LLM system for downtime and wrong answers',
  logicalId: 'docs-guide-llm-monitoring',
  repoUrl: 'https://github.com/checkly/docs',
  checks: {
    activated: true,
    frequency: Frequency.EVERY_10M,
    locations: ['us-east-1', 'eu-central-1'],
    tags: ['guide-llm-monitoring'],
    checkMatch: '**/__checks__/**/*.check.ts',
  },
  cli: { runLocation: 'us-east-1' },
})
