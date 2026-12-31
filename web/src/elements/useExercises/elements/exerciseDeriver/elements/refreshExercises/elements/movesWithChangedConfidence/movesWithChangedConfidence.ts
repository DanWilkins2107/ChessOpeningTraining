import type { CombinedMoveTrees } from '../../../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../../../../../shared/Side/Side';

type MoveWithChangedConfidence = { side: Side; path: string[] };

export const movesWithChangedConfidence = (
  before: CombinedMoveTrees,
  after: CombinedMoveTrees,
): MoveWithChangedConfidence[] =>
  Object.values(Side).flatMap((side) =>
    pathsWithChangedConfidence(before[side], after[side]).map((path) => ({
      side,
      path,
    })),
  );

function pathsWithChangedConfidence(
  before: MoveNode[],
  after: MoveNode[],
): string[][] {
  const changedConfidencePaths: string[][] = [];
  const path: string[] = [];

  const collectChangedConfidences = (
    nodesBefore: MoveNode[],
    nodesAfter: MoveNode[],
  ) => {
    nodesAfter.forEach((nodeAfter, index) => {
      const nodeBefore = nodesBefore[index];
      path.push(nodeAfter.san);
      if (nodeAfter.confidence !== nodeBefore.confidence)
        changedConfidencePaths.push([...path]);
      collectChangedConfidences(nodeBefore.children, nodeAfter.children);
      path.pop();
    });
  };

  collectChangedConfidences(before, after);
  return changedConfidencePaths;
}
