import { PIECES } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import type { Piece } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';

/** A piece's FEN letter. */
export const pieceLetter = (piece?: Piece): string | undefined =>
  Object.keys(PIECES).find((letter) => PIECES[letter] === piece);
