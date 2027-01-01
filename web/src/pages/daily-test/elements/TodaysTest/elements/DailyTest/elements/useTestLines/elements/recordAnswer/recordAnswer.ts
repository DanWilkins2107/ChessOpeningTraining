import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { TrainedMove } from '../../../../../../../../../../shared/TrainedMove/TrainedMove';
import type { SavedProgress } from '../../../../../../shared/SavedProgress/SavedProgress';

// play is the current line after the answer, and scored the questions the answer settled: none for a wrong guess.
export function recordAnswer(
  { line_index, results }: SavedProgress,
  play: ExercisePlay,
  scored: TrainedMove[],
): SavedProgress {
  const current = results.at(line_index);
  const answers = [
    ...(current?.answers ?? []),
    // A scored path ends with the move asked.
    ...scored.map(({ path }) => path.at(-1)!),
  ];
  const outcomes = [
    ...(current?.outcomes ?? []),
    ...scored.map(({ correct }) =>
      correct ? ('rightFirstTry' as const) : ('wrong' as const),
    ),
  ];
  const lineDone = play.toPlay.length === 0;
  return {
    line_index: lineDone ? line_index + 1 : line_index,
    move_index: lineDone ? 0 : answers.length,
    results: [
      ...results.slice(0, line_index),
      { type: play.type, answers, outcomes, missed: play.missed },
    ],
  };
}
