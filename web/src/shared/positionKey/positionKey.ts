import type { Chess } from 'chess.ts';

export function positionKey(chess: Chess): string {
  const [board, turn, castling, enPassant] = chess.fen().split(' ');
  const keepsEnPassant =
    enPassant !== '-' &&
    squaresBesidePushedPawn(enPassant, turn).some((square) =>
      canCaptureEnPassantFrom(chess, square),
    );
  return [board, turn, castling, keepsEnPassant ? enPassant : '-'].join(' ');
}

function squaresBesidePushedPawn(enPassant: string, turn: string): string[] {
  const file = enPassant.charCodeAt(0);
  const rank = Number(enPassant[1]) + (turn === 'w' ? -1 : 1);
  // One may be off the board, where chess.ts finds no moves.
  return [file - 1, file + 1].map(
    (besideFile) => `${String.fromCharCode(besideFile)}${rank}`,
  );
}

function canCaptureEnPassantFrom(chess: Chess, square: string): boolean {
  // One square only, as listing every legal move takes seconds over all of a user's move trees.
  return chess
    .moves({ square, verbose: true })
    .some((move) => move.flags.includes('e'));
}
