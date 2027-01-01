import { Chess } from 'chess.ts';
import type { Color } from 'chess.ts';

export const fenWithPawnMoved = (
  position: string,
  from: string,
  to: string,
  color: Color,
) => {
  const chess = new Chess(position);
  chess.remove(from);
  chess.put({ type: 'p', color }, to);
  return chess.fen();
};
