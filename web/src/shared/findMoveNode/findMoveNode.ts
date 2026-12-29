import type { MoveNode } from '../MoveNode/MoveNode.ts';

export const findMoveNode = (
  tree: MoveNode[],
  path: string[],
): MoveNode | undefined => {
  let nodes = tree;
  let node: MoveNode | undefined;
  for (const san of path) {
    node = nodes.find((candidate) => candidate.san === san);
    if (node === undefined) return undefined;
    nodes = node.children;
  }
  return node;
};
