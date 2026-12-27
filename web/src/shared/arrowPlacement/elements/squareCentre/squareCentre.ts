import { Side } from '../../../Side/Side';

/** Measured in squares from the top left of the board. */
export function squareCentre(square: string, orientation: Side) {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0) + 0.5;
  const rank = Number(square[1]) - 0.5;
  return orientation === Side.White
    ? { x: file, y: 8 - rank }
    : { x: 8 - file, y: rank };
}
