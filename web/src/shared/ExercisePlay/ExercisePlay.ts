import type { Exercise } from '../Exercise/Exercise';
import type { Side } from '../Side/Side';

// An exercise being played. Paths run from the start up to and including the asked move.
// side is the repertoire's side, which isn't always the side being played.
export type ExercisePlay = {
  type: Exercise['type'];
  side: Side;
  startFen: string;
  toPlay: string[][];
  done: string[][];
  missed: boolean;
};
