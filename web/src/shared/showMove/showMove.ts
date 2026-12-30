import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import { scoreMoves } from '../scoreMoves/scoreMoves';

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
