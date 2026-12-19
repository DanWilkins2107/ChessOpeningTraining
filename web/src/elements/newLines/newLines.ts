// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { levelWeights } from '../levelWeights/levelWeights';

const MIN_WORK = 15;

export const newLines = <T>(
  unseen: T[],
  activeWeight: number,
  random: () => number,
): { exercise: T; weight: number }[] => {
  const pool = [...unseen];
  const added: { exercise: T; weight: number }[] = [];
  let total = activeWeight;
  while (total < MIN_WORK && pool.length > 0) {
    const [exercise] = pool.splice(Math.floor(random() * pool.length), 1);
    added.push({ exercise, weight: levelWeights.line[0] });
    total += levelWeights.line[0];
  }
  return added;
};
