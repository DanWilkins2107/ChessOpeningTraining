import { Chess } from 'chess.ts';

export const selectionAt = (position: string, square: string) => {
  const chess = new Chess(position);
  return chess.get(square)?.color === chess.turn()
    ? { position, square, moves: chess.moves({ square, verbose: true }) }
    : null;
};
