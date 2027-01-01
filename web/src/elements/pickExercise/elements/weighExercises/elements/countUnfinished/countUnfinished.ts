import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { TrainingSession } from '../../../../shared/TrainingSession/TrainingSession';

export const countUnfinished = (
  exercises: TrainingSession['exercises'],
  type: Exercise['type'],
) =>
  exercises.filter(
    (exercise) => exercise.type === type && exercise.status !== 'finished',
  ).length;
