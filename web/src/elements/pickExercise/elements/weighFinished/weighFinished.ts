import type { Candidate } from '../../shared/Candidate/Candidate';
import { recencyWeight } from '../../shared/recencyWeight/recencyWeight';
import type { TrainingSession } from '../../shared/TrainingSession/TrainingSession';

export const weighFinished = ({
  exercises,
  history,
}: TrainingSession): Candidate[] =>
  exercises
    .filter((exercise) => exercise.status === 'finished')
    .map(({ type, side, startFen, path }) => ({ type, side, startFen, path }))
    .map((exercise) => ({
      exercise,
      weight: recencyWeight(exercise, history),
    }));
