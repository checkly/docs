# Monitor an LLM system for downtime and wrong answers

Self-contained sample for `/guides/llm-monitoring`. Run commands from this directory using your own Checkly account credentials and a model API key.

```bash
npm ci
npx checkly env add ANTHROPIC_API_KEY "your-key" --secret
npx checkly test --record
npx checkly deploy
```

The sample creates three uptime monitors and one Multistep check, all tagged `guide-llm-monitoring`.

- `uptime.check.ts`: a URL monitor and a DNS monitor every minute and an SSL monitor every hour, from three locations in parallel. The host is the model API, because the sample has no application of its own. Without a key the API answers 401, so the URL monitor asserts 401.
- `support-bot.spec.ts`: asks the bot one fixed question, asserts in code, then has a judge model answer yes or no per criterion. The weights of the criteria that were met add up to the semantic correctness, and the check fails under the pass mark in `rules.ts`.
- `judge.spec.ts`: holds the judge to two fixed answers with exact expected scores. Its check is `testOnly`, so it runs with `npx checkly test` and is never deployed.
- `bot.ts`: a single model call that stands in for an application.
- `llm.ts` calls the Claude Messages API. `llm.openai.ts` is the same function for the OpenAI Chat Completions API. To use it, replace `llm.ts` with it, store `OPENAI_API_KEY`, and set `HOST` in `uptime.check.ts` to `api.openai.com`.

No alert channels are attached, so a failed run sends no notification. The deployed Multistep check calls a model four times every 10 minutes, which spends model tokens until you delete the project with `npx checkly destroy`.

## Verify a failure

```bash
# The door: point the monitors at a hostname that cannot resolve. Three monitors fail.
LLM_HOST=closed.invalid npx checkly test --record

# The answer: give the bot a policy that still allows store credit. The Multistep check fails under the pass mark, at 60% in the recorded run.
npx checkly test -e BOT_RELEASE=stale --record
```

Neither command changes what is deployed. To see the deployed answer check fail on its schedule, run `npx checkly env add BOT_RELEASE stale`, wait for its next run, then `npx checkly env rm BOT_RELEASE --force`.

## Author verification

- Verified with CLI 10.15.0 on 2026-12-23 as `docs-guide-llm-monitoring`.
- Recorded session `01a2a51b-ae86-764b-8c97-538de67f68c5` with `BOT_RELEASE=stale`: `1 failed, 4 passed, 5 total`, error `semantic correctness 60%, pass mark 80%`, criterion `no-extras` not met.
- Recorded session `01a2a514-a223-760f-be7c-c2711c71a581` with `LLM_HOST=closed.invalid`: `3 failed, 2 passed, 5 total`. With both switches: `4 failed, 1 passed, 5 total`.
- `LLM_HOST=api.openai.com npx checkly test uptime`: all three monitors pass, so the OpenAI API also answers 401 without a key.
- The OpenAI variant was run with `llm.openai.ts` in place of `llm.ts`: the healthy run passed and the stale run failed with `semantic correctness 60%, pass mark 80%`.
- With the model URL in `llm.ts` pointed at `closed.invalid`, the Multistep checks fail at the request with `getaddrinfo ENOTFOUND`. With the `decision` criterion inverted, both Multistep checks fail and the answer check reports 60%.
- With `BOT_RELEASE=stale` set as an account variable, the next scheduled run of the answer check failed with `attempts: 2` and `semantic correctness 60%, pass mark 80%` while the three monitors kept passing. `answer-failing.png` was captured then.
- `npx checkly deploy` leaves out the `testOnly` judge check: four resources are deployed, and all five run under `npx checkly test`.
- The guide's measured results come from running `askBot` and `judge` from this sample in a local harness, not on Checkly: 50 healthy and 30 stale runs for each provider with `claude-haiku-5-5` and `claude-sonnet-5-6`, then `gpt-6-luna` and `gpt-6.2-sol`. Healthy runs passed 49 of 50 and 50 of 50. Stale runs failed 30 of 30 and 30 of 30. The two fixed answers in `judge.spec.ts` scored 100 and 60 in 20 of 20 runs for each provider.
- The terminal blocks in the guide show the run summary and the error lines of the captures; every line is verbatim.
- Raw terminal captures live in the gitignored `.captures/` directory.
