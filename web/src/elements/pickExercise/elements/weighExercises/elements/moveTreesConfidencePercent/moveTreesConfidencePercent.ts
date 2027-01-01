import { confidencePercent } from '../../../../../../shared/confidencePercent/confidencePercent';
import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { Side } from '../../../../../../shared/Side/Side';

export const moveTreesConfidencePercent = (trees: CombinedMoveTrees[]) =>
  confidencePercent(
    trees.flatMap((sharing) =>
      Object.values(Side).map((side) => ({
        side,
        startFen: sharing.startFen,
        moves: sharing[side],
      })),
    ),
  );
