// fallow-ignore-file unused-file -- 93363d1c 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { findMoveNode } from '../../../../../../shared/findMoveNode/findMoveNode';
import { lineStatus } from '../../shared/lineStatus/lineStatus';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { replyConfidences } from '../../../../../../shared/replyConfidences/replyConfidences';
import { Side } from '../../../../../../shared/Side/Side';

export const splitStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
): ExerciseStatus => {
  const node = findMoveNode(tree, path);
  if (node === undefined) return 'unseen';
  const lines = mapMovesToLineArray([node]).map((line) => [
    ...path.slice(0, -1),
    ...line,
  ]);
  if (lines.every((line) => lineStatus(side, tree, line) === 'unseen')) {
    return 'unseen';
  }
  const replyMax = maxConfidence(side === Side.White ? 2 : 1, side);
  return replyConfidences(tree, path).every(
    (confidence) => confidence === replyMax,
  )
    ? 'finished'
    : 'active';
};
