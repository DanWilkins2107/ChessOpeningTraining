import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { startOfTodayUtc } from '../shared/expiry/expiry';
import { gateFilePrefix, repoRoot } from '../shared/repoPaths/repoPaths';
import { trackedFiles } from '../shared/trackedFiles/trackedFiles';
import { lineProblems } from './todoGate';

const LOCKFILE = /(^|\/)(package-lock\.json|npm-shrinkwrap\.json|[^/]*\.lock)$/;

// Explains the format, so its examples have placeholders and past dates.
const DELEGATION_SKILL = '.claude/skills/delegation/SKILL.md';

const ownFiles = gateFilePrefix(import.meta.filename);

describe('todo gate', () => {
  it('finds no rotten TODOs in tracked files', () => {
    expect(rottenTodos()).toEqual([]);
  });
});

function rottenTodos(): string[] {
  const today = startOfTodayUtc();
  const found: string[] = [];

  for (const file of scannedFiles()) {
    const text = readTextFile(file);
    if (text === null) continue;

    text.split(/\r?\n/).forEach((line, index) => {
      for (const problem of lineProblems(line, today)) {
        found.push(`${file}:${index + 1}: ${problem}`);
      }
    });
  }

  return found;
}

function scannedFiles(): string[] {
  return trackedFiles(repoRoot).filter(
    (file) =>
      !file.startsWith(ownFiles) &&
      file !== DELEGATION_SKILL &&
      !LOCKFILE.test(file),
  );
}

function readTextFile(file: string): string | null {
  const contents = readFileSync(path.join(repoRoot, file));
  return contents.includes(0) ? null : contents.toString('utf8');
}
