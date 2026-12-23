---
name: run-tests
description: How to run tests in this repo. Use before running any test, including reruns.
---

# Run tests

Test the minimum needed, with the smallest command that covers your change. Several agents share this machine, and test runs are slow when they overlap.

- Run only the tests that cover your change, in one command:

  ```bash
  npx vitest run web/src/path/to/a.test.ts web/src/path/to/b.test.tsx
  ```

- Run `npm run test:meta` once before raising a PR, not after each edit. It runs the gates in `meta/`, `web/meta/` and `supabase/meta/`, and doesn't need Docker. Fix every failure it lists in one go.
- Don't rerun without changing something first. The one exception is a timeout: rerun that test once on its own, and if it times out again, leave it to CI.
- Never run the full suite or mutation testing. CI runs the full suite on every PR, and mutation testing runs nightly.
