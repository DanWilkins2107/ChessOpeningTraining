import type { ChosenMoveTree } from '../../../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { normaliseStartFen } from '../../../../../../../../shared/normaliseStartFen/normaliseStartFen';
import type { TrainedMove } from '../../../../../../../../shared/TrainedMove/TrainedMove';
import { movesContainPath } from './elements/movesContainPath/movesContainPath';

export function holdingMoveTreeId(
  trees: ChosenMoveTree[],
  { side, startFen, path }: Omit<TrainedMove, 'correct'>,
): string {
  const tree = trees.find(
    (candidate) =>
      candidate.side === side &&
      normaliseStartFen(candidate.startFen) === startFen &&
      movesContainPath(candidate.moves, path),
  );
  // Combined trees only merge moves with the same start and path, so at least one tree holds the whole path.
  if (!tree) throw new Error(`No ${side} move tree holds ${path.join(' ')}`);
  return tree.id;
}
