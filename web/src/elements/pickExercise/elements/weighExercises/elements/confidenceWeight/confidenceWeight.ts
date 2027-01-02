import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { boostAsMoveTreesAreLearnt } from './elements/boostAsMoveTreesAreLearnt/boostAsMoveTreesAreLearnt';
import { boostWhileMoveTreesAreNew } from './elements/boostWhileMoveTreesAreNew/boostWhileMoveTreesAreNew';

export const confidenceWeight = (
  { type }: Exercise,
  moveTreesConfidencePercent: number,
): number => {
  const moveTreesConfidence = moveTreesConfidencePercent / 100;
  const boost =
    type === 'line'
      ? boostWhileMoveTreesAreNew(moveTreesConfidence)
      : boostAsMoveTreesAreLearnt(moveTreesConfidence);
  return 1 + boost;
};
