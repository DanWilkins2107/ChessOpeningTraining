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

- Run `npm run test:meta` when checking meta tests, not the full test suite.
- Every run saves its full output in `reports/tests/` and prints the file's path as its last line. To see more of a run's output, search its log instead of rerunning.
- Don't rerun without changing something first. The one exception is a timeout: rerun that test once on its own, and if it times out again, leave it to CI.
- Never run the full suite or mutation testing. CI runs the full suite on every PR, and mutation testing runs nightly.
