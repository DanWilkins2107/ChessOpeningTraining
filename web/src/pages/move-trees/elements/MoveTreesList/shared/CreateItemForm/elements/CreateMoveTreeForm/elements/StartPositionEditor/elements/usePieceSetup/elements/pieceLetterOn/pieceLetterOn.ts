import { pieceLetter } from '../../shared/pieceLetter/pieceLetter';
import { readPlacement } from '../../../../../../../../../../../../../../shared/readPlacement/readPlacement';

/** The FEN letter of the piece on a square. */
export const pieceLetterOn = (fen: string, square: string) =>
  pieceLetter(readPlacement(fen).get(square));
