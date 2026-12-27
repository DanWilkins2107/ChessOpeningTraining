import { Chess } from 'chess.ts';

// Prototype check: well formed, one king each, no pawns on the end ranks, and
// the side that just moved isn't in check.
export function startFenError(startFen: string): string | undefined {
  const fen = startFen.trim();
  if (fen === '') return undefined;
  if (!new Chess().validateFen(fen).valid) return "This isn't a valid FEN.";

  const [board, turn, castling] = fen.split(' ');
  const ranks = board.split('/');
  if (!/^[^K]*K[^K]*$/.test(board)) return 'White needs one king.';
  if (!/^[^k]*k[^k]*$/.test(board)) return 'Black needs one king.';
  if (/p/i.test(ranks[0] + ranks[7]))
    return "Pawns can't be on the first or last row.";
  const otherTurn = turn === 'w' ? 'b' : 'w';
  if (new Chess(`${board} ${otherTurn} ${castling} - 0 1`).inCheck())
    return turn === 'w'
      ? "Black is in check, so it can't be White's move."
      : "White is in check, so it can't be Black's move.";
  return undefined;
}
