// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the line picker, which uses it through deriveExercises.
import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { findMoveNode } from '../../../../../../shared/findMoveNode/findMoveNode';
import { lineStatus } from '../lineStatus/lineStatus';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { replyConfidences } from '../../../../../../shared/replyConfidences/replyConfidences';
import type { Side } from '../../../../../../shared/Side/Side';
import type { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';

// The status of an exercise that asks for every move after path, all played by mover.
export const allMovesStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
  mover: ReturnType<typeof whoseMove>,
): ExerciseStatus => {
  const moves = path.length === 0 ? tree : findMoveNode(tree, path)?.children;
  const lines = mapMovesToLineArray(moves ?? []).map((line) => [
    ...path,
    ...line,
  ]);
  if (
    lines.every((line) => lineStatus(side, tree, line, startFen) === 'unseen')
  ) {
    return 'unseen';
  }
  const max = maxConfidence(mover);
  return replyConfidences(tree, path).every((confidence) => confidence === max)
    ? 'finished'
    : 'active';
};
