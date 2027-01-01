import type { CombinedMoveTrees } from '../../../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { pathsWithChangedConfidence } from './elements/pathsWithChangedConfidence/pathsWithChangedConfidence';
import { Side } from '../../../../../../../../shared/Side/Side';

type MoveWithChangedConfidence = { side: Side; path: string[] };

export const movesWithChangedConfidence = (
  before: CombinedMoveTrees,
  after: CombinedMoveTrees,
): MoveWithChangedConfidence[] =>
  Object.values(Side).flatMap((side) =>
    pathsWithChangedConfidence(before[side], after[side]).map((path) => ({
      side,
      path,
    })),
  );
