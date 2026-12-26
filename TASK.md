# Your task: retry my mistakes

1. Finish `wrongIds` in `lib/retry.ts` until `pnpm vitest run` passes.
2. On the result view in the quiz page, add a link to `?retry=<attemptId>` when the score is not full.
3. When `retry` is present, load that attempt (only if it belongs to the signed-in user) and show just the wrong questions.
4. Update `submitQuiz` so a retry is scored out of the questions shown. Decide this on the server; don't trust a list from the browser.
