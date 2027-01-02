import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, it } from 'vitest';
import { mutationFiles, splitFiles } from './shard.ts';

it('assigns every mutation target once, without test or constants files', () => {
  const files = mutationFiles();
  expect(files).toContain('web/src/main.tsx');
  expect(
    files.some((file) =>
      /\.test\.tsx?$|\/tests-shared\/|\.constants\.ts$/.test(file),
    ),
  ).toBe(false);
  const shards = splitFiles(files, 4);
  expect(shards.every((shard) => shard.length > 0)).toBe(true);
  expect(shards.flat().sort()).toEqual(files);
});

function runReportWithShardStatuses(...shards: (string[] | null)[]) {
  const cwd = mkdtempSync(path.join(tmpdir(), 'mutation-report-'));
  try {
    mkdirSync(path.join(cwd, 'reports/mutation'), { recursive: true });
    shards.forEach((statuses, shardIndex) => {
      if (!statuses) return;
      const mutants = statuses.map((status, id) => ({
        id,
        status,
        mutatorName: 'BooleanLiteral',
        replacement: 'false',
        location: { start: { line: 7, column: 2 } },
      }));
      const files = { [`source${shardIndex}.ts`]: { mutants } };
      writeFileSync(
        path.join(cwd, `reports/mutation/shard-${shardIndex}.json`),
        JSON.stringify({ files }),
      );
    });
    return spawnSync(
      process.execPath,
      [path.join(import.meta.dirname, 'report.js')],
      {
        cwd,
        encoding: 'utf8',
        env: { ...process.env, SHARD_COUNT: String(shards.length) },
      },
    );
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

it('weights by mutant count and prints misses from every shard', () => {
  const result = runReportWithShardStatuses(
    ['Killed', 'Survived', 'Timeout'],
    ['NoCoverage'],
  );
  expect(result.status).toBe(1);
  expect(result.stdout).toContain(
    'source0.ts:7:2 Survived BooleanLiteral #0/1 -> "false"',
  );
  expect(result.stdout).toContain(
    'source1.ts:7:2 NoCoverage BooleanLiteral #1/0',
  );
  expect(result.stdout).toContain('50.00%');
});

it('passes at 100% with Stryker exclusions', () => {
  const result = runReportWithShardStatuses(
    ['Killed', 'Ignored'],
    ['Timeout', 'CompileError', 'RuntimeError'],
  );
  expect(result.status).toBe(0);
  expect(result.stdout).toContain('2 detected, 0 survived, 0 uncovered');
});

it('fails on missing results but lists later survivors', () => {
  const result = runReportWithShardStatuses(null, ['Survived']);
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('Incomplete mutation report for shard 0');
  expect(result.stdout).toContain('source1.ts:7:2 Survived');
  expect(result.stdout).not.toContain('Mutation score');
});

it('applies overlapping includes and exclusions in order', () => {
  const file = 'web/src/main.tsx';
  expect(mutationFiles([file, file, '!' + file, file])).toEqual([file]);
});
