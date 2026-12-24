import type { BookMove } from '../../../../shared/BookMove/BookMove';

export const gamesOf = ({ white, draws, black }: BookMove) =>
  white + draws + black;
