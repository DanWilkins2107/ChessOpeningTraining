// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../TrainedMove/TrainedMove';

type Scored = { play: ExercisePlay; scored: TrainedMove[] };

// Scores the next moves to play: one in a line, as many as given in a split.
export function scoreMoves(
  play: ExercisePlay,
  sans: string[],
  correct: boolean,
): Scored {
  const count = play.toPlay[0]?.length;
  const isScored = (path: string[]) =>
    path.length === count && sans.includes(path[count - 1]);
  const paths = play.toPlay.filter(isScored);
  return {
    play: {
      side: play.side,
      toPlay: play.toPlay.filter((path) => !isScored(path)),
      done: [...play.done, ...paths],
      missed: false,
    },
    scored: paths.map((path) => ({ side: play.side, path, correct })),
  };
}
