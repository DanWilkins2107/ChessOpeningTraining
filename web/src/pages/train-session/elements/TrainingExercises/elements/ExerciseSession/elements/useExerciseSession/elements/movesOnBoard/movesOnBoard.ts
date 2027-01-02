import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { currentQuestion } from '../../../../../../../../../../shared/currentQuestion/currentQuestion';
import { isSplit } from '../../../../../../../../../../shared/isSplit/isSplit';

export const movesOnBoard = (play: ExercisePlay) => {
  const question = currentQuestion(play);
  if (question) return question.position;
  const last = play.done[play.done.length - 1];
  return isSplit(play) ? last.slice(0, -1) : last;
};
