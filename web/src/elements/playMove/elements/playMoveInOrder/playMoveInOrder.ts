// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../../../shared/scoreMoves/scoreMoves';
import type { Answer } from '../../shared/Answer/Answer';

export function playMoveInOrder(play: ExercisePlay, san: string): Answer {
  const next = play.toPlay[0];
  if (next.at(-1) !== san) {
    return { answer: 'wrong', play: { ...play, missed: true }, scored: [] };
  }
  return { answer: 'right', ...scoreMoves(play, [next], !play.missed) };
}
