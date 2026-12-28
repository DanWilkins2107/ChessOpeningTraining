import { Side } from '../Side/Side';

export function squareCentre(square: string, orientation: Side) {
  // In squares from the top left of the board.
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0) + 0.5;
  const rank = Number(square[1]) - 0.5;
  return orientation === Side.White
    ? { x: file, y: 8 - rank }
    : { x: 8 - file, y: rank };
}
