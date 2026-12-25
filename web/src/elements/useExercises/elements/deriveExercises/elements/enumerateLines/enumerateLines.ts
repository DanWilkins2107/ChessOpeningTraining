// fallow-ignore-file unused-file -- 1c3bb1b3 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../shared/Side/Side';
import { whoseMove } from '../../../../../../shared/whoseMove/whoseMove';

export const enumerateLines = (
  side: Side,
  tree: MoveNode[],
  startFen: string,
): Exercise[] =>
  mapMovesToLineArray(tree)
    .filter((path) =>
      path.some((_, index) => whoseMove(side, startFen, index) === 'own'),
    )
    .map((path) => ({ type: 'line', side, startFen, path }));
