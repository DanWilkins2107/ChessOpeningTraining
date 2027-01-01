import type { Move } from 'chess.ts';

export const targetSquares = (selected?: { moves: Move[] }) =>
  selected?.moves.map((move) => move.to);
