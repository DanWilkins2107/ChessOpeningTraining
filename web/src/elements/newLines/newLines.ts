// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../Exercise/Exercise';
import { levelWeights } from '../levelWeights/levelWeights';
import { sameExercise } from '../sameExercise/sameExercise';

const ENOUGH_WORK = 15;
const NEW_LINE_WEIGHT = levelWeights.line[0];

export const newLines = <T extends Exercise>(
  unlearntLines: T[],
  activeWork: number,
  history: Exercise[],
  random: () => number = Math.random,
): { exercise: T; weight: number }[] => {
  const started = unlearntLines.filter((line) => wasPicked(line, history));
  const untouched = unlearntLines.filter((line) => !wasPicked(line, history));
  const drawn: T[] = [];
  let work = activeWork + started.length * NEW_LINE_WEIGHT;
  while (work < ENOUGH_WORK && untouched.length > 0) {
    drawn.push(...untouched.splice(Math.floor(random() * untouched.length), 1));
    work += NEW_LINE_WEIGHT;
  }
  return [...started, ...drawn].map((exercise) => ({
    exercise,
    weight: NEW_LINE_WEIGHT,
  }));
};

const wasPicked = (line: Exercise, history: Exercise[]) =>
  history.some((pick) => sameExercise(line, pick));
