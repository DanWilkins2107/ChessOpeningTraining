import { maxConfidence } from '../../../maxConfidence/maxConfidence';
import { whoseMove } from '../../../whoseMove/whoseMove';
import type { Score } from '../../shared/Score/Score';
import type { SidedTree } from '../../shared/SidedTree/SidedTree';

export const scores = (
  { side, startFen, moves }: SidedTree,
  movesPlayed: number,
): Score[] =>
  moves.flatMap((move) => [
    {
      confidence: move.confidence ?? 0,
      max: maxConfidence(whoseMove(side, startFen, movesPlayed)),
    },
    ...scores({ side, startFen, moves: move.children }, movesPlayed + 1),
  ]);
