import { APIRequestContext } from '@playwright/test'
import { complete, BOT_MODEL } from './llm'
import { POLICY } from './rules'

// A stand-in for your application. In your project, the body is one request to your own endpoint.
// It borrows the check's policy only because the sample has no knowledge base of its own.
export async function askBot(request: APIRequestContext, question: string) {
  // BOT_RELEASE=stale plays a release whose knowledge base still holds an old policy.
  const policy = process.env.BOT_RELEASE === 'stale'
    ? POLICY.replace('no refunds and no store credit', 'no refunds, only store credit')
    : POLICY
  const system = `You are the support assistant for Danube, an online bookshop. Answer in three sentences or fewer.\n\n${policy}`
  return complete(request, { model: BOT_MODEL, system, user: question })
}
