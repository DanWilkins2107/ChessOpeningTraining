# ChessOpeningTraining

- If making a UI PR change, always provide PR evidence.

## Testing

Several agents share this machine, so every extra test run slows the others.

- Finish a batch of edits, then run only the tests that cover them, in one command: `npx vitest run --maxWorkers=2 web/src/path/to/a.test.ts web/src/path/to/b.test.tsx > vitest.local 2>&1`.
- Search `vitest.local` (gitignored) for results. Never rerun tests just to see different output.
- Don't rerun without changing something first. The one exception is a timeout: rerun that test once on its own, and if it times out again, leave it to CI.
- Run `npm run check` before raising a PR. It covers typecheck, lint and format-check. Typecheck needs the gitignored `supabase/database.types.ts`: run `npm run db:test:start` then `npm run db:types` once, and again after any migration.
- Do not run the full suite: no `npm test`, `npm run test:coverage` or `npm run check:full`. CI runs all of it on every PR.
- Mutation testing (`npm run mutation`, Stryker) runs nightly in its own workflow, not per PR. Don't run it locally or wait on it before raising a PR; surviving mutants are picked up from the nightly report.
