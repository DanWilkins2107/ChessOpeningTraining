import type { Exercise } from '../../../../../../../../shared/Exercise/Exercise.ts';
import { mapMovesToLineArray } from '../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray.ts';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode.ts';
import { ownConfidences } from '../../../../../../../../shared/ownConfidences/ownConfidences.ts';
import type { Side } from '../../../../../../../../shared/Side/Side.ts';

export const enumerateLines = (
  side: Side,
  tree: MoveNode[],
  startFen: string,
): Exercise[] =>
  mapMovesToLineArray(tree)
    .filter((path) => ownConfidences(side, tree, path, startFen).length > 0)
    .map((path) => ({ type: 'line', side, startFen, path }));
