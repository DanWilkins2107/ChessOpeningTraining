// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { currentQuestion } from '../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../shared/scoreMoves/scoreMoves';

// Gives up on the current question, scoring its moves as wrong: one in a line, but every move left in a split,
// which ends it.
export function showMove(play: ExercisePlay): ReturnType<typeof scoreMoves> {
  const question = currentQuestion(play);
  if (question === undefined) throw new Error('The exercise is over');
  return scoreMoves(play, question.expected, false);
}
