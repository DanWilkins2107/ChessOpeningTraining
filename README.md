# ChessOpeningTraining

## Mutation testing

Nightly runs, manual runs and PRs titled `mutation-fix: ...` use four parallel
jobs to stay within GitHub's six-hour job limit. Each runner sorts the files
selected by `stryker.config.json` by decreasing size, breaking ties by path,
and takes every fourth file. Each runs the same Vitest suite.

The report job lists every `Survived` and `NoCoverage` mutant with its location
and shard. Download the corresponding `mutation-<shard>` artifact for the full
Stryker JSON. The overall score counts killed and timed-out mutants over all
detected, surviving and uncovered mutants. Any miss fails the 100% gate.
A missing report fails the run without hiding results from the other jobs.
