import { BITS } from 'chess.ts/dist/constants.js';
import {
  generateMoves,
  isKingAttacked,
  makeMove,
} from 'chess.ts/dist/state.js';
import type { HexMove, State } from 'chess.ts/dist/types.js';
import { algebraic } from 'chess.ts/dist/utils.js';

const ORDINARY_MOVE =
  /^([KQRBN]?)([a-h]?)([1-8]?)x?([a-h][1-8])(?:=([QRBN]))?[+#]?$/;
const CASTLING = /^O-O(-O)?[+#]?$/;

export function playSan(state: State, san: string): State | null {
  const matchesSan = moveMatcher(san);
  for (const move of generateMoves(state, { legal: false })) {
    if (!matchesSan(move)) continue;
    const next = makeMove(state, move);
    if (!isKingAttacked(next, state.turn)) return next;
  }
  return null;
}

type MoveMatcher = (move: HexMove) => boolean;

const moveMatcher = (san: string): MoveMatcher =>
  castlingMatcher(san) ?? ordinaryMoveMatcher(san);

function castlingMatcher(san: string): MoveMatcher | undefined {
  const castling = CASTLING.exec(san);
  if (!castling) return undefined;
  const flag = castling[1] ? BITS.QSIDE_CASTLE : BITS.KSIDE_CASTLE;
  return (move) => (move.flags & flag) !== 0;
}

function ordinaryMoveMatcher(san: string): MoveMatcher {
  const sanParts = ORDINARY_MOVE.exec(san);
  if (!sanParts) return () => false;
  const [, pieceLetter, namedFile, namedRank, to, promotion] = sanParts;
  const piece = pieceLetter.toLowerCase() || 'p';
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
