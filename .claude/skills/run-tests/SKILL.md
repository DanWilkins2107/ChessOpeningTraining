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

- To run one whole group of tests, use its command, not the full test suite:

  | Command                      | Runs                                     | Needs Docker and the test database |
  | ---------------------------- | ---------------------------------------- | ---------------------------------- |
  | `npm run test:unit`          | All unit tests, web and Supabase         | No                                 |
  | `npm run test:meta`          | Meta tests                               | No                                 |
  | `npm run test:integration`   | Web integration tests                    | Yes                                |
  | `npm run test:supabase`      | All Supabase tests, unit and integration | Yes                                |
  | `npm run test:supabase:unit` | Supabase unit tests                      | No                                 |

| `npm run test:marketing` | Marketing database tests | Yes, the marketing one |

- Start the test database with `npm run db:test:start` (`npm run marketing:db:test:start` for marketing) if it isn't already running. Other agents share it, so don't stop or restart it.
- Every run saves its full output in `reports/tests/` and prints the file's path as its last line. To see more of a run's output, search its log instead of rerunning.
- Don't rerun without changing something first. The one exception is a timeout: rerun that test once on its own, and if it times out again, leave it to CI.
- Never run the full suite or mutation testing. CI runs the full suite on every PR, and mutation testing runs nightly.
