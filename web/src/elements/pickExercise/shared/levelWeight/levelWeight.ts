import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeights } from './elements/levelWeights/levelWeights';
import { lowestConfidence } from './elements/lowestConfidence/lowestConfidence';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { treeOf } from '../../../../shared/treeOf/treeOf';
import { weightAt } from './elements/weightAt/weightAt';

export const levelWeight = (
  trees: CombinedMoveTrees[],
  exercise: Exercise,
): number => {
  const level = lowestConfidence(treeOf(trees, exercise), exercise);
  return weightAt(levelWeights[exercise.type], level);
};
