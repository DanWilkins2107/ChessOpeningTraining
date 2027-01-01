import { EmptyPlay } from '../../../../../../shared/EmptyPlay/EmptyPlay';
import { TrainingProgress } from '../../shared/TrainingProgress/TrainingProgress';

const NO_MOVE_TREES_DETAIL =
  'Create a move tree, then come back to train its moves.';

const NO_MOVES_DETAIL =
  'Add some moves to a move tree, then come back to train them.';

export function NothingToTrain({ hasMoveTrees }: { hasMoveTrees: boolean }) {
  return (
    <EmptyPlay
      progress={<TrainingProgress trained={0} />}
      heading="Nothing to train yet"
      detail={hasMoveTrees ? NO_MOVES_DETAIL : NO_MOVE_TREES_DETAIL}
    />
  );
}
