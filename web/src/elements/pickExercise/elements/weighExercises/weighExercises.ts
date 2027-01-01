import type { Candidate } from '../../shared/Candidate/Candidate';
import { confidenceWeight } from './elements/confidenceWeight/confidenceWeight';
import { countUnfinished } from './elements/countUnfinished/countUnfinished';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeight } from '../../shared/levelWeight/levelWeight';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { moveTreesConfidencePercent } from './elements/moveTreesConfidencePercent/moveTreesConfidencePercent';
import { recencyWeight } from '../../shared/recencyWeight/recencyWeight';
import type { TrainingSession } from '../../shared/TrainingSession/TrainingSession';

export const weighExercises = (
  trees: CombinedMoveTrees[],
  { exercises, history }: TrainingSession,
  pool: Exercise[],
): Candidate[] => {
  const percent = moveTreesConfidencePercent(trees);
  return pool.map((exercise) => ({
    exercise,
    weight:
      levelWeight(trees, exercise) *
      recencyWeight(exercise, history) *
      confidenceWeight(exercise, percent) *
      Math.sqrt(countUnfinished(exercises, exercise.type)),
  }));
};
