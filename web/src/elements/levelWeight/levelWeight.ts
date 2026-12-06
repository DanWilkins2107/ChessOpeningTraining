// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import type { Exercise } from '../Exercise/Exercise';
import type { MoveNode } from '../MoveNode/MoveNode';
import { ownConfidences } from '../ownConfidences/ownConfidences';
import { quizzedConfidences } from '../quizzedConfidences/quizzedConfidences';
import { replyConfidences } from '../replyConfidences/replyConfidences';

type PickedType = Exclude<Exercise['type'], 'ownSplit'>;

export const levelWeights: Record<PickedType, number[]> = {
  line: [4, 2, 1, 0.5, 0.5],
  split: [2, 1],
  otherColour: [2, 1],
};

export const levelWeight = (
  trees: Record<ChosenMoveTree['side'], MoveNode[]>,
  exercise: Exercise,
): number =>
  // as-reason: deriveExercises never yields ownSplit, but Exercise allows it.
  levelWeights[exercise.type as PickedType][
    Math.min(...quizzed(trees[exercise.side], exercise))
  ];

const quizzed = (
  tree: MoveNode[],
  { type, side, path }: Exercise,
): number[] => {
  if (type === 'line') return ownConfidences(side, tree, path);
  if (type === 'split') return replyConfidences(tree, path);
  return quizzedConfidences(side, tree, path);
};
