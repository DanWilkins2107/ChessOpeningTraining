import { execFileSync } from 'node:child_process';

export function trackedFiles(root: string, ...folders: string[]): string[] {
  return execFileSync('git', ['ls-files', '-z', ...folders], { cwd: root })
    .toString('utf8')
    .split('\0')
    .filter((file) => file !== '');
}
