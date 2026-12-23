import type { BookMove } from '../BookMove/BookMove';

export const gamesOf = ({ white, draws, black }: BookMove) =>
  white + draws + black;
