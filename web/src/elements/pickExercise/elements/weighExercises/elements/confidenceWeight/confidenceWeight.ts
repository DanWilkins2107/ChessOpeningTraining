// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';

const MAX_BOOST = 0.2;

export const confidenceWeight = (
  { type }: Exercise,
  repertoirePercent: number,
): number => {
  const repertoireConfidence = repertoirePercent / 100;
  const boost =
    type === 'line'
      ? boostWhileRepertoireIsNew(repertoireConfidence)
      : boostAsRepertoireIsLearnt(repertoireConfidence);
  return 1 + boost;
};

const boostWhileRepertoireIsNew = (repertoireConfidence: number) =>
  MAX_BOOST * (1 - repertoireConfidence);

const boostAsRepertoireIsLearnt = (repertoireConfidence: number) =>
  MAX_BOOST * repertoireConfidence;
