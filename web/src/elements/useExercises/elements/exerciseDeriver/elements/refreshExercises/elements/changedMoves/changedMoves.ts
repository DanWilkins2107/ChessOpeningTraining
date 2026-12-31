import type { CombinedMoveTrees } from '../../../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../../../../../shared/Side/Side';

type ChangedMove = { side: Side; path: string[] };

export const changedMoves = (
  before: CombinedMoveTrees,
  after: CombinedMoveTrees,
): ChangedMove[] =>
  Object.values(Side).flatMap((side) =>
    changedPaths(before[side], after[side]).map((path) => ({ side, path })),
  );

function changedPaths(before: MoveNode[], after: MoveNode[]): string[][] {
  const found: string[][] = [];
  const path: string[] = [];

  const walk = (olds: MoveNode[], news: MoveNode[]) => {
    news.forEach((node, index) => {
      const old = olds[index];
      path.push(node.san);
      if (node.confidence !== old.confidence) found.push([...path]);
      walk(old.children, node.children);
      path.pop();
    });
  };

  walk(before, after);
  return found;
}
