import type { Move } from 'chess.ts';

export const targetSquares = (
  showMoveHints: boolean,
  selected?: { moves: Move[] },
) => (showMoveHints ? selected?.moves.map((move) => move.to) : undefined);
