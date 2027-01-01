import type { Exercise } from '../../../../../../shared/Exercise/Exercise';

const MAX_BOOST = 0.2;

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

const boostWhileMoveTreesAreNew = (moveTreesConfidence: number) =>
  MAX_BOOST * (1 - moveTreesConfidence);

const boostAsMoveTreesAreLearnt = (moveTreesConfidence: number) =>
  MAX_BOOST * moveTreesConfidence;
