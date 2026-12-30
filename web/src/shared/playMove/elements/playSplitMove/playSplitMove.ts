import type { ExercisePlay } from '../../../ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../../scoreMoves/scoreMoves';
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
