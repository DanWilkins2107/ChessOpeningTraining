// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../../../shared/scoreMoves/scoreMoves';
import type { Answer } from '../../shared/Answer/Answer';

export function playSplitMove(play: ExercisePlay, san: string): Answer {
  const isPlayed = (path: string[]) => path.at(-1) === san;
  if (play.done.some(isPlayed)) return { answer: 'repeat', play, scored: [] };
  const found = play.toPlay.find(isPlayed);
  if (found === undefined) {
    return { answer: 'wrong', play: { ...play, missed: true }, scored: [] };
  }
  return { answer: 'right', ...scoreMoves(play, [found], !play.missed) };
}
