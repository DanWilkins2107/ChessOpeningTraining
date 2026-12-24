// fallow-ignore-file unused-file -- 1c3bb1b3 2027-01-29 landed ahead of deriveExercises (74a47fb0), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { mapMovesToLineArray } from '../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { ownConfidences } from '../../../../../../shared/ownConfidences/ownConfidences';
import type { Side } from '../../../../../../shared/Side/Side';

// Leaves out lines that ask nothing: no own move, or only ones with alternatives.
export const enumerateLines = (side: Side, tree: MoveNode[]): Exercise[] =>
  mapMovesToLineArray(tree)
    .filter((path) => ownConfidences(side, tree, path).length > 0)
    .map((path) => ({ type: 'line', side, path }));
