import { readFileSync } from 'node:fs';
import path from 'node:path';
import { repoRoot } from '../repoPaths/repoPaths';
import { trackedFiles } from '../trackedFiles/trackedFiles';

const TYPESCRIPT = /\.tsx?$/;

export function trackedTypeScript(): string[] {
  return trackedFiles(repoRoot).filter((file) => TYPESCRIPT.test(file));
}

export function problemsIn(
  files: string[],
  rule: (file: string, text: string) => string[],
): string[] {
  return files.flatMap((file) =>
    rule(file, readFileSync(path.join(repoRoot, file), 'utf8')).map(
      (problem) => `${file}:${problem}`,
    ),
  );
}
