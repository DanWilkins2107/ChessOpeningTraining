# ChessOpeningTraining

- If making a UI PR change, always provide PR evidence.

## Testing

- Run only the tests for the files you changed, e.g. `npx vitest run src/path/to/file.test.ts`.
- Run `npm run check` before raising a PR. It covers typecheck, lint and format-check. Typecheck needs the gitignored `supabase/database.types.ts`: run `npm run db:test:start` then `npm run db:types` once, and again after any migration.
- Run `npm run test:meta` once before raising a PR, not after each edit. It runs the gates in `meta/`, `web/meta/` and `supabase/meta/`, and doesn't need Docker. Fix every failure it lists in one go.
- Do not run the full suite: no `npm test`, `npm run test:coverage` or `npm run check:full`. CI runs all of it on every PR.
- Mutation testing (`npm run mutation`, Stryker) runs nightly in its own workflow, not per PR. Don't run it locally or wait on it before raising a PR; surviving mutants are picked up from the nightly report.
