// fallow-ignore-file unused-file -- 93363d1c 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import type { ExerciseStatus } from '../ExerciseStatus/ExerciseStatus';
import { lineStatus } from '../lineStatus/lineStatus';
import { mapMovesToLineArray } from '../mapMovesToLineArray/mapMovesToLineArray';
import { maxConfidence } from '../maxConfidence/maxConfidence';
import type { MoveNode } from '../MoveNode/MoveNode';

export const splitStatus = (
  side: ChosenMoveTree['side'],
  tree: MoveNode[],
  path: string[],
): ExerciseStatus => {
  const node = findNode(tree, path);
  if (node === undefined) return 'unseen';
  const lines = mapMovesToLineArray([node]).map((line) => [
    ...path.slice(0, -1),
    ...line,
  ]);
  if (lines.every((line) => lineStatus(side, tree, line) === 'unseen')) {
    return 'unseen';
  }
  const replyMax = maxConfidence(side === 'white' ? 2 : 1, side);
  return node.children.every((reply) => (reply.confidence ?? 0) === replyMax)
    ? 'finished'
    : 'active';
};

const findNode = (tree: MoveNode[], path: string[]): MoveNode | undefined => {
  let nodes = tree;
  let node: MoveNode | undefined;
  for (const san of path) {
    node = nodes.find((candidate) => candidate.san === san);
    if (node === undefined) return undefined;
    nodes = node.children;
  }
  return node;
};
