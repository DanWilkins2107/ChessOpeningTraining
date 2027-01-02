import { algebraic } from 'chess.ts/dist/utils.js';
import { ORDINARY_MOVE } from './ordinaryMoveMatcher.constants';
import type { MoveMatcher } from '../../shared/MoveMatcher/MoveMatcher';

export function ordinaryMoveMatcher(san: string): MoveMatcher {
  const sanParts = ORDINARY_MOVE.exec(san);
  if (!sanParts) return () => false;
  const [, pieceLetter, namedFile, namedRank, to, promotion] = sanParts;
  const piece = pieceLetter.toLowerCase() || 'p';
  // A pawn move names its file only when it captures.
  const fromFile = piece === 'p' ? namedFile || to[0] : namedFile;
  return (move) => {
    const from = algebraic(move.from);
    return (
      move.piece === piece &&
      algebraic(move.to) === to &&
      from.startsWith(fromFile) &&
      from.endsWith(namedRank) &&
      move.promotion === promotion?.toLowerCase()
    );
  };
}
