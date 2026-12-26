// fallow-ignore-file unused-file -- c9d6c32f 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';

export const enumerateOtherColour = (
  side: Side,
  tree: MoveNode[],
  startFen: string,
): Exercise[] => {
  const found: Exercise[] = [];
  const path: string[] = [];

  const walk = (nodes: MoveNode[], quizzed: boolean) => {
    const yours = whoseMove(side, startFen, path.length) === 'opponent';
    const nowQuizzed = quizzed || (yours && nodes.length === 1);
    for (const node of nodes) {
      path.push(node.san);
      if (node.children.length === 0 && nowQuizzed)
        found.push({ type: 'otherColour', side, startFen, path: [...path] });
      walk(node.children, nowQuizzed);
      path.pop();
    }
  };

  walk(tree, false);
  return found;
};
