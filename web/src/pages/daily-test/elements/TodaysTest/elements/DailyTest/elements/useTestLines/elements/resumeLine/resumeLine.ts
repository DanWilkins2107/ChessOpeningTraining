import type { TestLine } from '../../../../../../../../../../../../supabase/functions/start-daily-test/TestLine';
import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { playMove } from '../../../../../../../../../../shared/playMove/playMove';
import type { SavedProgress } from '../../../../../../shared/SavedProgress/SavedProgress';

export function resumeLine(
  line: TestLine,
  savedResult?: SavedProgress['results'][number],
): ExercisePlay {
  const unstartedPlay: ExercisePlay = {
    type: line.type,
    side: line.side,
    startFen: line.startFen,
    toPlay: pathsToAsk(line),
    done: [],
    missed: false,
  };
  if (!savedResult) return unstartedPlay;
  const resumed = savedResult.correctMoves.reduce(
    (play, san) => playMove(play, san).play,
    unstartedPlay,
  );
  return { ...resumed, missed: savedResult.missed };
}

function pathsToAsk(line: TestLine): string[][] {
  switch (line.type) {
    case 'line':
    case 'otherColour':
      return line.askedMoveIndexes.map((index) =>
        line.path.slice(0, index + 1),
      );
    case 'split':
    case 'ownSplit':
      return line.replies.map((reply) => [...line.path, reply]);
  }
}
