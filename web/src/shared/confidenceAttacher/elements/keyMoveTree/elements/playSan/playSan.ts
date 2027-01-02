import {
  generateMoves,
  isKingAttacked,
  makeMove,
} from 'chess.ts/dist/state.js';
import type { State } from 'chess.ts/dist/types.js';
import { castlingMatcher } from './elements/castlingMatcher/castlingMatcher';
import { ordinaryMoveMatcher } from './elements/ordinaryMoveMatcher/ordinaryMoveMatcher';

// The same as chess.move(san), but much faster. That writes out every legal move's SAN to find a match, which takes
// seconds over all of a user's move trees. Returns the state after the move, or null if it is illegal.
export function playSan(state: State, san: string): State | null {
  const matchesSan = castlingMatcher(san) ?? ordinaryMoveMatcher(san);
  for (const move of generateMoves(state, { legal: false })) {
    if (!matchesSan(move)) continue;
    const next = makeMove(state, move);
    if (!isKingAttacked(next, state.turn)) return next;
  }
  return null;
}
