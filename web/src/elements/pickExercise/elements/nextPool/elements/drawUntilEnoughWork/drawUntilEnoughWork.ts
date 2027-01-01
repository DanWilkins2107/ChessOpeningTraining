import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import type { TrackedExercise } from '../../shared/TrackedExercise/TrackedExercise';

export const drawUntilEnoughWork = (
  untouchedLines: TrackedExercise[],
  workStillNeeded: number,
  workFor: (exercise: Exercise) => number,
  random: () => number,
): TrackedExercise[] => {
  const left = [...untouchedLines];
  const drawn: TrackedExercise[] = [];
  let workDrawn = 0;
  while (workDrawn < workStillNeeded && left.length > 0) {
    const [next] = left.splice(Math.floor(random() * left.length), 1);
    drawn.push(next);
    workDrawn += workFor(next);
  }
  return drawn;
};
