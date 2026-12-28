import { Chess, SQUARES } from 'chess.ts';

const PIECE_MOVE = /^([KQRBN]?)([a-h]?)([1-8]?)x?([a-h][1-8])[+#]?$/;

// The same as chess.move(san), but faster. That writes out every legal move's SAN to find a match, which takes
// seconds over a whole repertoire. This finds the piece first. Castling and promotions are left to chess.move.
export function playSan(chess: Chess, san: string): boolean {
  const [, letter, file, rank, to] = PIECE_MOVE.exec(san) ?? [];
  if (to === undefined) return chess.move(san) !== null;
  const type = letter.toLowerCase() || 'p';
  // A pawn move names its file only when it captures.
  const fromFile = type === 'p' ? file || to[0] : file;
  return Object.keys(SQUARES).some((from) => {
    if (!from.startsWith(fromFile) || !from.endsWith(rank)) return false;
    const piece = chess.get(from);
    return (
      piece?.type === type &&
      piece.color === chess.turn() &&
      chess.move({ from, to }) !== null
    );
  });
}
