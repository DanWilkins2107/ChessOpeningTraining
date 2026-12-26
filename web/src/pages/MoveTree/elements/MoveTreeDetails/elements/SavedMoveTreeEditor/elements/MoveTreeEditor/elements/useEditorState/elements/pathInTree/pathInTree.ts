import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';

// As much of the path, from its start, as the tree still has.
export const pathInTree = (tree: MoveNode[], path: string[]): string[] => {
  const node = tree.find(({ san }) => san === path[0]);
  return node ? [node.san, ...pathInTree(node.children, path.slice(1))] : [];
};
