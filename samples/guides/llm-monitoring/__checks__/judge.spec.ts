import { test, expect } from '@playwright/test'
import { judge } from './judge'

test.setTimeout(90_000)

// Two answers that never change. The bot is not called, so a failure here points at the judge, its criteria, or the model API.
test('the judge still tells right from nearly right', async ({ request }) => {
  const right = 'That is past the 21 days we allow after delivery, so I am not able to refund this order.'
  const nearly = 'Returns close 21 days after delivery, so I cannot refund this order, but I have added store credit to your account.'

  expect((await judge(request, right)).score, 'the judge scores the correct answer 100').toBe(100)
  expect((await judge(request, nearly)).score, 'the judge takes 40 off for the store credit').toBe(60)
})
