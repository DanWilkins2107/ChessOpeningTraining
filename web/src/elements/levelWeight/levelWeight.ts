// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import { levelWeights } from '../levelWeights/levelWeights';
import type { MoveNode } from '../MoveNode/MoveNode';
import { ownConfidences } from '../ownConfidences/ownConfidences';
import type { PickedExercise } from '../PickedExercise/PickedExercise';
import { quizzedConfidences } from '../quizzedConfidences/quizzedConfidences';
import { replyConfidences } from '../replyConfidences/replyConfidences';

type Trees = Record<ChosenMoveTree['side'], MoveNode[]>;

export const levelWeight = (trees: Trees, exercise: PickedExercise): number => {
  const level = lowestConfidence(trees[exercise.side], exercise);
  return weightAt(levelWeights[exercise.type], level);
};

const lowestConfidence = (tree: MoveNode[], exercise: PickedExercise) =>
  Math.min(...confidencesQuizzedBy(tree, exercise));

const confidencesQuizzedBy = (
  tree: MoveNode[],
  { type, side, path }: PickedExercise,
): number[] => {
  if (type === 'line') return ownConfidences(side, tree, path);
  if (type === 'split') return replyConfidences(tree, path);
  return quizzedConfidences(side, tree, path);
};

const weightAt = (weights: number[], level: number): number =>
  weights[Math.min(level, weights.length - 1)];
