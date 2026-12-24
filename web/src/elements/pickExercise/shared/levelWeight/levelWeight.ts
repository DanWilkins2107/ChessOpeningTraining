// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Side } from '../../../../shared/Side/Side';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeights } from './elements/levelWeights/levelWeights';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { ownConfidences } from '../../../../shared/ownConfidences/ownConfidences';
import { quizzedConfidences } from '../../../../shared/quizzedConfidences/quizzedConfidences';
import { replyConfidences } from '../../../../shared/replyConfidences/replyConfidences';

type Trees = Record<Side, MoveNode[]>;

export const levelWeight = (trees: Trees, exercise: Exercise): number => {
  const level = lowestConfidence(trees[exercise.side], exercise);
  return weightAt(levelWeights[exercise.type], level);
};

const lowestConfidence = (tree: MoveNode[], exercise: Exercise) =>
  Math.min(...confidencesQuizzedBy(tree, exercise));

const confidencesQuizzedBy = (
  tree: MoveNode[],
  { type, side, path }: Exercise,
): number[] => {
  if (type === 'line') return ownConfidences(side, tree, path);
  if (type === 'split' || type === 'ownSplit')
    return replyConfidences(tree, path);
  return quizzedConfidences(side, tree, path);
};

const weightAt = (weights: number[], level: number): number =>
  weights[Math.min(level, weights.length - 1)];
