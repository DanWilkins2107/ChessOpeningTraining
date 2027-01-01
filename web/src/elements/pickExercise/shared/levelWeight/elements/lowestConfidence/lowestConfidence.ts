import { confidencesQuizzedBy } from './elements/confidencesQuizzedBy/confidencesQuizzedBy';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';

export const lowestConfidence = (tree: MoveNode[], exercise: Exercise) =>
  Math.min(...confidencesQuizzedBy(tree, exercise));
