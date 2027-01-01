import { Chess } from 'chess.ts';
import type { EngineLine } from '../../../../shared/EngineLine/EngineLine';
import type { UciLine } from '../../shared/UciLine/UciLine';
import { negated } from './elements/negated/negated';
import { MOVES_SHOWN } from './toEngineLine.constants';

export function toEngineLine(fen: string, line: UciLine): EngineLine {
  const chess = new Chess(fen);
  const whiteToMove = chess.turn() === 'w';
  return {
    score: whiteToMove ? line.score : negated(line.score),
    moves: line.moves.slice(0, MOVES_SHOWN).flatMap((uci) => {
      // Sloppy also reads Stockfish's way of writing moves.
      const move = chess.move(uci, { sloppy: true });
      return move === null ? [] : [move.san];
    }),
  };
}
