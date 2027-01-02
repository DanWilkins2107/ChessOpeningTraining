import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';

export function pathsWithChangedConfidence(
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
