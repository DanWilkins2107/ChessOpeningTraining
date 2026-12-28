import type { ExerciseStatus } from '../../../../../../shared/ExerciseStatus/ExerciseStatus';
import { maxConfidence } from '../../../../../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { ownConfidences } from '../../../../../../shared/ownConfidences/ownConfidences';
import type { Side } from '../../../../../../shared/Side/Side';

export const lineStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): ExerciseStatus => {
  const own = ownConfidences(side, tree, path, startFen);
  // A line that asks nothing counts as finished, so the splits on it can start.
  if (own.at(-1) === 0) return 'unseen';
  const ownMax = maxConfidence('own');
  return own.every((confidence) => confidence === ownMax)
    ? 'finished'
    : 'active';
};
