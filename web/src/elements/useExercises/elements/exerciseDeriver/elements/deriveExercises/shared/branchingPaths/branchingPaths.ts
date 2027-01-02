import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode.ts';

export const branchingPaths = (
  nodes: MoveNode[],
  path: string[] = [],
): string[][] => [
  ...(nodes.length >= 2 ? [path] : []),
  ...nodes.flatMap((node) =>
    branchingPaths(node.children, [...path, node.san]),
  ),
];
