// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import { Side } from '../Side/Side';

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
  const toMove = sideToMove(position);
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

const sideToMove = (position: string[]) =>
  position.length % 2 === 0 ? Side.White : Side.Black;

const lastMoves = (paths: string[][]) =>
  paths.map((path) => path[path.length - 1]);
