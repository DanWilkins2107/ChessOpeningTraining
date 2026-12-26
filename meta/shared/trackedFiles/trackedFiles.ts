import { execFileSync } from 'node:child_process';

// Lists the files git tracks under `root`, relative to it. `folders` narrows
// the list to those folders inside `root`.
export function trackedFiles(root: string, ...folders: string[]): string[] {
  return execFileSync('git', ['ls-files', '-z', ...folders], { cwd: root })
    .toString('utf8')
    .split('\0')
    .filter((file) => file !== '');
}
