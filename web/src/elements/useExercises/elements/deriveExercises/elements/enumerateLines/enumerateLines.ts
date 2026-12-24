// fallow-ignore-file unused-file -- 1c3bb1b3 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { Side } from '../../../../../../shared/Side/Side';

export const enumerateLines = (side: Side, tree: MoveNode[]): Exercise[] => {
  const firstOwnIndex = side === Side.White ? 0 : 1;
  return mapMovesToLineArray(tree)
    .filter((path) => path.length > firstOwnIndex)
    .map((path) => ({ type: 'line', side, path }));
};
