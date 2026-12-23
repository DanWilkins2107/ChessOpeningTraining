---
name: run-tests
description: How to run tests in this repo. Use before running any test, including reruns.
---

# Run tests

Test the minimum needed, with the smallest command that covers your change. Several agents share this machine, and test runs are slow when they overlap.

- Finish a batch of edits first, then run only the tests that cover them, in one command:

  ```bash
  npx vitest run --maxWorkers=2 web/src/path/to/a.test.ts web/src/path/to/b.test.tsx > vitest.local 2>&1
  ```

- Search `vitest.local` (gitignored) for results. Never rerun tests just to see different output.
- Don't rerun without changing something first. The one exception is a timeout: rerun that test once on its own, and if it times out again, leave it to CI.
- Never run the full suite or mutation testing. CI runs the full suite on every PR, and mutation testing runs nightly.
