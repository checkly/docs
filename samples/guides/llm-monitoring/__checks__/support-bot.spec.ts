import { test, expect } from '@playwright/test'
import { askBot } from './bot'
import { judge } from './judge'
import { QUESTION, PASS_SCORE } from './rules'

test.setTimeout(90_000)

test('the support bot answers a late return correctly', async ({ request }) => {
  const answer = await test.step('ask the bot', () => askBot(request, QUESTION))

  await test.step('assert what code can check', async () => {
    expect(answer.trim(), 'the answer is not empty').not.toBe('')
    expect(answer.length, 'the answer is under 600 characters').toBeLessThan(600)
  })

  await test.step('have the judge score the rest', async () => {
    const { score, notMet } = await judge(request, answer)
    expect(score, `semantic correctness ${score}%, pass mark ${PASS_SCORE}%\nNot met: ${notMet.join('\n') || 'nothing'}\nThe bot said: "${answer}"`).toBeGreaterThanOrEqual(PASS_SCORE)
  })
})
