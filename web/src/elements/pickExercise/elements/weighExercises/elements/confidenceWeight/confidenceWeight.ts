// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';

const MAX_BOOST = 0.2;

export const confidenceWeight = (
  { type }: Exercise,
  moveTreesPercent: number,
): number => {
  const moveTreesConfidence = moveTreesPercent / 100;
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
