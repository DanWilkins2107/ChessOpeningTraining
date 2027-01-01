import type { Exercise } from '../Exercise/Exercise';
import type { Side } from '../Side/Side';

export type ExercisePlay = {
  type: Exercise['type'];
  side: Side;
  startFen: string;
  toPlay: string[][];
  done: string[][];
  missed: boolean;
};
