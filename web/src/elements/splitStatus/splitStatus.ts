// fallow-ignore-file unused-file -- 93363d1c 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import type { ExerciseStatus } from '../ExerciseStatus/ExerciseStatus';
import { findMoveNode } from '../../shared/findMoveNode/findMoveNode';
import { lineStatus } from '../lineStatus/lineStatus';
import { mapMovesToLineArray } from '../mapMovesToLineArray/mapMovesToLineArray';
import { maxConfidence } from '../maxConfidence/maxConfidence';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { replyConfidences } from '../replyConfidences/replyConfidences';

export const splitStatus = (
  side: ChosenMoveTree['side'],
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
  const replyMax = maxConfidence(side === 'white' ? 2 : 1, side);
  return replyConfidences(tree, path).every(
    (confidence) => confidence === replyMax,
  )
    ? 'finished'
    : 'active';
};
