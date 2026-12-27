import { Chess } from 'chess.ts';

// Prototype check: well formed, one king each, no pawns on the end ranks, and
// the side that just moved isn't in check.
export function startFenError(startFen: string): string | undefined {
  const fen = startFen.trim();
  if (fen === '') return undefined;
  if (!new Chess().validateFen(fen).valid) return "This isn't a valid FEN.";

  const [board, turn, ...rest] = fen.split(' ');
  const ranks = board.split('/');
  const kings = board.replace(/[^kK]/g, '');
  const otherTurn = [board, turn === 'w' ? 'b' : 'w', rest[0], '-', '0', '1'];
  if (
    (kings !== 'kK' && kings !== 'Kk') ||
    /p/i.test(ranks[0] + ranks[7]) ||
    new Chess(otherTurn.join(' ')).inCheck()
  )
    return "This position isn't possible in a game.";
  return undefined;
}
