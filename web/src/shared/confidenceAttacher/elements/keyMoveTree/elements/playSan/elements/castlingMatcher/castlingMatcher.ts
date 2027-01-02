import { BITS } from 'chess.ts/dist/constants.js';
import { CASTLING } from './castlingMatcher.constants';
import type { MoveMatcher } from '../../shared/MoveMatcher/MoveMatcher';

export function castlingMatcher(san: string): MoveMatcher | undefined {
  const castling = CASTLING.exec(san);
  if (!castling) return undefined;
  const flag = castling[1] ? BITS.QSIDE_CASTLE : BITS.KSIDE_CASTLE;
  return (move) => (move.flags & flag) !== 0;
}
