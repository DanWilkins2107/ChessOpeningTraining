// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { scoreMoves } from '../../shared/scoreMoves/scoreMoves';

export function showMove(play: ExercisePlay): ReturnType<typeof scoreMoves> {
  if (play.toPlay.length === 0) throw new Error('The exercise is over');
  switch (play.type) {
    case 'line':
    case 'otherColour':
      return scoreMoves(play, [play.toPlay[0]], false);
    case 'split':
    case 'ownSplit':
      return scoreMoves(play, play.toPlay, false);
  }
}
