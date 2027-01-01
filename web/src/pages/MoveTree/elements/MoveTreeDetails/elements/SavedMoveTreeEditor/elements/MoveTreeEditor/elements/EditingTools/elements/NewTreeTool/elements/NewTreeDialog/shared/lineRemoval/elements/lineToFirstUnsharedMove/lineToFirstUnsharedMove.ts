import { movesAfter } from '../../../../../../../../../../../../../../../../../../shared/movesAfter/movesAfter';
import type { SourceTree } from '../../../../../../shared/SourceTree/SourceTree';

// The line up to its first move that no other line uses.
export function lineToFirstUnsharedMove({ moves, line }: SourceTree): string[] {
  const hasSiblings = (path: string[]) =>
    movesAfter(moves, path.slice(0, -1)).length > 1;
  let path = line;
  while (path.length > 1 && !hasSiblings(path)) path = path.slice(0, -1);
  return path;
}
