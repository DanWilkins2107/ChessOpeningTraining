// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeights } from './elements/levelWeights/levelWeights';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { ownConfidences } from '../../../../shared/ownConfidences/ownConfidences';
import { quizzedConfidences } from '../../../../shared/quizzedConfidences/quizzedConfidences';
import { replyConfidences } from '../../../../shared/replyConfidences/replyConfidences';

export const levelWeight = (
  trees: CombinedMoveTrees[],
  exercise: Exercise,
): number => {
  const level = lowestConfidence(treeOf(trees, exercise), exercise);
  return weightAt(levelWeights[exercise.type], level);
};

const treeOf = (
  trees: CombinedMoveTrees[],
  { side, startFen }: Exercise,
): MoveNode[] => {
  const sharing = trees.find((candidate) => candidate.startFen === startFen);
  if (!sharing) throw new Error(`No move trees start from ${startFen}`);
  return sharing[side];
};

const lowestConfidence = (tree: MoveNode[], exercise: Exercise) =>
  Math.min(...confidencesQuizzedBy(tree, exercise));

const confidencesQuizzedBy = (
  tree: MoveNode[],
  { type, side, startFen, path }: Exercise,
): number[] => {
  if (type === 'line') return ownConfidences(side, tree, path, startFen);
  if (type === 'split' || type === 'ownSplit')
    return replyConfidences(tree, path);
  return quizzedConfidences(side, tree, path, startFen);
};

const weightAt = (weights: number[], level: number): number =>
  weights[Math.min(level, weights.length - 1)];
