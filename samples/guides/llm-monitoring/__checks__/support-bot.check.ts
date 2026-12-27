import { MultiStepCheck } from 'checkly/constructs'

new MultiStepCheck('support-bot-answers', {
  name: 'Support bot answers a late return correctly',
  code: { entrypoint: './support-bot.spec.ts' },
})

// The judge's own test. It runs with `npx checkly test` and is never deployed.
new MultiStepCheck('support-bot-judge', {
  name: 'Support bot judge tells right from nearly right',
  code: { entrypoint: './judge.spec.ts' },
  testOnly: true,
})
