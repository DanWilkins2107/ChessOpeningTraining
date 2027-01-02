import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import type { LineFeedbackProps } from '../../../../../../../../../../shared/LineFeedback/LineFeedback';
import type { StartedTest } from '../../../../../../shared/StartedTest/StartedTest';
import { resumeLine } from '../../shared/resumeLine/resumeLine';

export function resumeTest({ lines, line_index, results }: StartedTest): {
  play: ExercisePlay;
  heldMoves?: string[];
  feedback?: LineFeedbackProps;
} {
  const currentLineIndex = Math.min(line_index, lines.length - 1);
  const play = resumeLine(
    lines[currentLineIndex],
    results.at(currentLineIndex),
  );
  if (line_index < lines.length) return { play };
  // Already finished: the final position, as it was left behind the completion dialog.
  return {
    play,
    heldMoves: play.done.at(-1),
    feedback: { tone: 'idle', text: 'Test complete' },
  };
}
