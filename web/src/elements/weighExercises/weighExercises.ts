// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ChosenMoveTree } from '../ChosenMoveTree/ChosenMoveTree';
import { confidencePercent } from '../confidencePercent/confidencePercent';
import { confidenceWeight } from '../confidenceWeight/confidenceWeight';
import { deriveExercises } from '../deriveExercises/deriveExercises';
import type { Exercise } from '../Exercise/Exercise';
import { levelWeight } from '../levelWeight/levelWeight';
import type { MoveNode } from '../MoveNode/MoveNode';
import { newLines } from '../newLines/newLines';
import { recencyWeight } from '../recencyWeight/recencyWeight';
import { sides } from '../sides/sides';

type Trees = Record<ChosenMoveTree['side'], MoveNode[]>;
type Derived = ReturnType<typeof deriveExercises>[number];
type Candidate = { exercise: Derived; weight: number };

export const weighExercises = (
  trees: Trees,
  recent: Exercise[],
  random: () => number,
): Candidate[] => {
  const exercises = deriveExercises(trees);
  const active = exercises
    .filter((exercise) => exercise.status === 'active')
    .map((exercise) => ({ exercise, weight: levelWeight(trees, exercise) }));
  const unseenLines = exercises.filter(
    (exercise) => exercise.type === 'line' && exercise.status === 'unseen',
  );
  const activeWeight = active.reduce((total, { weight }) => total + weight, 0);
  const candidates = [
    ...active,
    ...newLines(unseenLines, activeWeight, random),
  ];
  if (candidates.length === 0) return revision(exercises, recent);

  const percent = confidencePercent(
    sides.map((side) => ({ side, moves: trees[side] })),
  );
  return candidates.map(({ exercise, weight }) => ({
    exercise,
    weight:
      weight *
      recencyWeight(exercise, recent) *
      confidenceWeight(exercise, percent) *
      Math.sqrt(unfinished(exercises, exercise.type)),
  }));
};

const revision = (exercises: Derived[], recent: Exercise[]): Candidate[] =>
  exercises
    .filter((exercise) => exercise.status === 'finished')
    .map((exercise) => ({
      exercise,
      weight: recencyWeight(exercise, recent),
    }));

const unfinished = (exercises: Derived[], type: Exercise['type']) =>
  exercises.filter(
    (exercise) => exercise.type === type && exercise.status !== 'finished',
  ).length;
