# ChessOpeningTraining

- If making a UI PR change, always provide PR evidence.

## Testing

- Run only the tests for the files you changed, e.g. `npx vitest run src/path/to/file.test.ts`. Typecheck, lint and format-check are fine too.
- Do not run the full suite: no `npm test`, `npm run test:coverage` or `npm run check`. CI runs all of it on every PR.
- Mutation testing (`npm run mutation`, Stryker) runs nightly in its own workflow, not per PR. Don't run it locally or wait on it before raising a PR; surviving mutants are picked up from the nightly report.
