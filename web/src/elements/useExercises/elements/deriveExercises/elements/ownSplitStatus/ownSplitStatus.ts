// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the line picker, which uses it through deriveExercises.
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { findMoveNode } from '../../../../../../shared/findMoveNode/findMoveNode';
import { lineStatus } from '../../shared/lineStatus/lineStatus';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { replyConfidences } from '../../../../../../shared/replyConfidences/replyConfidences';
import type { Side } from '../../../../../../shared/Side/Side';

export const ownSplitStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
): ExerciseStatus => {
  const moves = path.length === 0 ? tree : findMoveNode(tree, path)?.children;
  const lines = mapMovesToLineArray(moves ?? []).map((line) => [
    ...path,
    ...line,
  ]);
  if (lines.every((line) => lineStatus(side, tree, line) === 'unseen')) {
    return 'unseen';
  }
  const ownMax = maxConfidence(path.length + 1, side);
  return replyConfidences(tree, path).every(
    (confidence) => confidence === ownMax,
  )
    ? 'finished'
    : 'active';
};
