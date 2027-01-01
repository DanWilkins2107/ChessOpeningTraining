import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { TrackedExercise } from '../../shared/TrackedExercise/TrackedExercise';

export const withoutStatus = ({
  type,
  side,
  startFen,
  path,
}: TrackedExercise): Exercise => ({
  type,
  side,
  startFen,
  path,
});
