import { Chess } from 'chess.ts';
import { SHORT_COUNTERS } from './isSaveableFen.constants';

export function isSaveableFen(text: string): boolean {
  const fen = text.trim();
  return new Chess().validateFen(fen).valid && SHORT_COUNTERS.test(fen);
}
