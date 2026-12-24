// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { currentQuestion } from '../../shared/currentQuestion/currentQuestion';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../shared/scoreMoves/scoreMoves';
import type { TrainedMove } from '../../shared/TrainedMove/TrainedMove';

type Answer = {
  answer: 'right' | 'wrong' | 'repeat';
  play: ExercisePlay;
  scored: TrainedMove[];
};

// A wrong move can be tried again, but the next right one then scores as wrong.
export function playMove(play: ExercisePlay, san: string): Answer {
  const question = currentQuestion(play);
  if (question === undefined) throw new Error('The exercise is over');
  if (question.found.includes(san)) {
    return { answer: 'repeat', play, scored: [] };
  }
  if (!question.expected.includes(san)) {
    return { answer: 'wrong', play: { ...play, missed: true }, scored: [] };
  }
  return { answer: 'right', ...scoreMoves(play, [san], !play.missed) };
}
