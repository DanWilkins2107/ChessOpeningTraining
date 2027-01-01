import { EmptyPlay } from '../../../../../../shared/EmptyPlay/EmptyPlay';
import { TrainingProgress } from '../../shared/TrainingProgress/TrainingProgress';
import {
  NO_MOVES_DETAIL,
  NO_MOVE_TREES_DETAIL,
} from './NothingToTrain.constants';

export function NothingToTrain({ hasMoveTrees }: { hasMoveTrees: boolean }) {
  return (
    <EmptyPlay
      progress={<TrainingProgress trained={0} />}
      heading="Nothing to train yet"
      detail={hasMoveTrees ? NO_MOVES_DETAIL : NO_MOVE_TREES_DETAIL}
    />
  );
}
