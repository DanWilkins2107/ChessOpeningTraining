// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../Exercise/Exercise';

const MAX_BOOST = 0.2;

export const confidenceWeight = (
  { type }: Exercise,
  percent: number,
): number => {
  const confidence = percent / 100;
  const boost =
    type === 'line'
      ? boostWhileLearning(confidence)
      : boostOnceLearnt(confidence);
  return 1 + boost;
};

const boostWhileLearning = (confidence: number) => MAX_BOOST * (1 - confidence);

const boostOnceLearnt = (confidence: number) => MAX_BOOST * confidence;
