import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../TrainedMove/TrainedMove';

type Scored = { play: ExercisePlay; scored: TrainedMove[] };

export function scoreMoves(
  play: ExercisePlay,
  paths: string[][],
  correct: boolean,
): Scored {
  return {
    play: {
      ...play,
      toPlay: play.toPlay.filter((path) => !paths.includes(path)),
      done: [...play.done, ...paths],
      missed: false,
    },
    scored: paths.map((path) => ({
      side: play.side,
      startFen: play.startFen,
      path,
      correct,
    })),
  };
}
