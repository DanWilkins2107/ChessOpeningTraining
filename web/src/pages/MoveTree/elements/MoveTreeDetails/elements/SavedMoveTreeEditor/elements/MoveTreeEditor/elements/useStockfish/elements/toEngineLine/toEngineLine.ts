import { Chess } from 'chess.ts';
import type { EngineLine } from '../../../../shared/EngineLine/EngineLine';
import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import type { UciLine } from '../../shared/UciLine/UciLine';

const MOVES_SHOWN = 12;

export function toEngineLine(fen: string, line: UciLine): EngineLine {
  const chess = new Chess(fen);
  const whiteToMove = chess.turn() === 'w';
  return {
    score: whiteToMove ? line.sideToMoveScore : negated(line.sideToMoveScore),
    moves: line.moves.slice(0, MOVES_SHOWN).flatMap((uci) => {
      const move = chess.move(uci, { sloppy: true });
      return move === null ? [] : [move.san];
    }),
  };
}

const negated = (score: EngineScore): EngineScore =>
  'mate' in score
    ? { mate: 0 - score.mate }
    : { centipawns: 0 - score.centipawns };
