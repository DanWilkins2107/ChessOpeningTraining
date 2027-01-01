import type { Chess } from 'chess.ts';
import { canCaptureEnPassantFrom } from './elements/canCaptureEnPassantFrom/canCaptureEnPassantFrom.ts';
import { squaresBesidePushedPawn } from './elements/squaresBesidePushedPawn/squaresBesidePushedPawn.ts';

export function positionKey(chess: Chess): string {
  const [board, turn, castling, enPassant] = chess.fen().split(' ');
  const keepsEnPassant =
    enPassant !== '-' &&
    squaresBesidePushedPawn(enPassant, turn).some((square) =>
      canCaptureEnPassantFrom(chess, square),
    );
  return [board, turn, castling, keepsEnPassant ? enPassant : '-'].join(' ');
}
