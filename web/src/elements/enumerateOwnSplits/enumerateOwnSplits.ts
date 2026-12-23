import type { Exercise } from '../Exercise/Exercise';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';

export const enumerateOwnSplits = (
  side: Side,
  tree: MoveNode[],
): Exercise[] => {
  const ownParity = side === Side.White ? 0 : 1;
  const found: Exercise[] = [];
  const path: string[] = [];

  const walk = (nodes: MoveNode[]) => {
    if (path.length % 2 === ownParity && nodes.length >= 2) {
      found.push({ type: 'ownSplit', side, path: [...path] });
    }
    for (const node of nodes) {
      path.push(node.san);
      walk(node.children);
      path.pop();
    }
  };

  walk(tree);
  return found;
};
