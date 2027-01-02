import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../../../../../../../../../../shared/TrainedMove/TrainedMove';
import type { SavedProgress } from '../../../../../../shared/SavedProgress/SavedProgress';

// scored is the questions the answer settled: none for a wrong guess.
export function recordAnswer(
  { line_index, results }: SavedProgress,
  playAfterAnswer: ExercisePlay,
  scored: TrainedMove[],
): SavedProgress {
  const currentLineResult = results.at(line_index) ?? {
    correctMoves: [],
    outcomes: [],
  };
  const correctMoves = [
    ...currentLineResult.correctMoves,
    // A scored path ends with the move asked.
    ...scored.map(({ path }) => path.at(-1)!),
  ];
  const outcomes = [
    ...currentLineResult.outcomes,
    ...scored.map(({ correct }) =>
      correct ? ('rightFirstTry' as const) : ('wrong' as const),
    ),
  ];
  const lineDone = playAfterAnswer.toPlay.length === 0;
  return {
    line_index: lineDone ? line_index + 1 : line_index,
    move_index: lineDone ? 0 : correctMoves.length,
    results: [
      ...results.slice(0, line_index),
      {
        type: playAfterAnswer.type,
        correctMoves,
        outcomes,
        missed: playAfterAnswer.missed,
      },
    ],
  };
}
