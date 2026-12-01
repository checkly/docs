export type Case = {
  args: Record<string, unknown>
  maxMs?: number
  maxBytes?: number
}

export const CASES: Record<string, Case> = {
  whoami: { args: {}, maxMs: 3000 },
  'get-check': { args: { checkId: process.env.CANARY_CHECK_ID! } },
  'list-check-results': { args: { checkId: process.env.CANARY_CHECK_ID!, limit: 10 } },
}

export const SKIPPED: Record<string, string> = {
  'delete-check': 'destructive',
  'trigger-checks': 'consumes check-run quota',
  'invite-account-member': 'sends email, not idempotent',
}
