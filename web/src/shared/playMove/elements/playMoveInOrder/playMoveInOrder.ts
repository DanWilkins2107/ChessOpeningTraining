import type { ExercisePlay } from '../../../ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../../scoreMoves/scoreMoves';
import type { Answer } from '../../shared/Answer/Answer';

export function playMoveInOrder(play: ExercisePlay, san: string): Answer {
  const next = play.toPlay[0];
  if (next.at(-1) !== san) {
    return { answer: 'wrong', play: { ...play, missed: true }, scored: [] };
  }
  return { answer: 'right', ...scoreMoves(play, [next], !play.missed) };
}
