// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { confidencePercent } from './elements/confidencePercent/confidencePercent';
import { confidenceWeight } from './elements/confidenceWeight/confidenceWeight';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeight } from '../../shared/levelWeight/levelWeight';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { recencyWeight } from '../../shared/recencyWeight/recencyWeight';
import { Side } from '../../../../shared/Side/Side';
import type { TrainingSession } from '../../shared/TrainingSession/TrainingSession';

type Trees = Record<Side, MoveNode[]>;
type Candidate = { exercise: Exercise; weight: number };

export const weighExercises = (
  trees: Trees,
  { exercises, history }: TrainingSession,
  pool: Exercise[],
): Candidate[] => {
  const percent = repertoirePercent(trees);
  return pool.map((exercise) => ({
    exercise,
    weight:
      levelWeight(trees, exercise) *
      recencyWeight(exercise, history) *
      confidenceWeight(exercise, percent) *
      Math.sqrt(unfinished(exercises, exercise.type)),
  }));
};

const repertoirePercent = (trees: Trees) =>
  confidencePercent(
    Object.values(Side).map((side) => ({ side, moves: trees[side] })),
  );

const unfinished = (
  exercises: TrainingSession['exercises'],
  type: Exercise['type'],
) =>
  exercises.filter(
    (exercise) => exercise.type === type && exercise.status !== 'finished',
  ).length;
