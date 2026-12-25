// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { playMoveInOrder } from './elements/playMoveInOrder/playMoveInOrder';
import { playSplitMove } from './elements/playSplitMove/playSplitMove';
import type { Answer } from './shared/Answer/Answer';

export function playMove(play: ExercisePlay, san: string): Answer {
  if (play.toPlay.length === 0) throw new Error('The exercise is over');
  switch (play.type) {
    case 'line':
    case 'otherColour':
      return playMoveInOrder(play, san);
    case 'split':
    case 'ownSplit':
      return playSplitMove(play, san);
  }
}
