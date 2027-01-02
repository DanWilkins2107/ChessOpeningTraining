import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import type { Side } from '../Side/Side';
import { lastMoves } from './elements/lastMoves/lastMoves';
import { sideToMove } from './elements/sideToMove/sideToMove';

type Question = {
  position: string[];
  toMove: Side;
  expected: string[];
  found: string[];
};

export function currentQuestion(play: ExercisePlay): Question | undefined {
  if (play.toPlay.length === 0) return undefined;
  const next = play.toPlay[0];
  const position = next.slice(0, -1);
  const toMove = sideToMove(play.startFen, position);
  switch (play.type) {
    case 'line':
    case 'otherColour':
      return { position, toMove, expected: lastMoves([next]), found: [] };
    case 'split':
    case 'ownSplit':
      return {
        position,
        toMove,
        expected: lastMoves(play.toPlay),
        found: lastMoves(play.done),
      };
  }
}
