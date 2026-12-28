import { Chess } from 'chess.ts';
import { FILES } from '../../../../../../../../../../shared/files/files.constants';

export const NORMAL_FEN =
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];
export type Placement = Map<string, string>;
type Turn = 'w' | 'b';
export const turnOf = (fen: string): Turn =>
  fen.split(' ')[1] === 'b' ? 'b' : 'w';

export function readBoard(fen: string): Placement {
  const placement: Placement = new Map();
  for (const [index, row] of fen.split(' ')[0].split('/').entries()) {
    let file = 0;
    for (const symbol of row) {
      if (/\d/.test(symbol)) file += Number(symbol);
      else placement.set(`${FILES[file++]}${8 - index}`, symbol);
    }
  }
  return placement;
}

export const CASTLING = [
  { right: 'K', king: 'e1', rook: 'h1', color: 'White', way: 'Kingside' },
  { right: 'Q', king: 'e1', rook: 'a1', color: 'White', way: 'Queenside' },
  { right: 'k', king: 'e8', rook: 'h8', color: 'Black', way: 'Kingside' },
  { right: 'q', king: 'e8', rook: 'a8', color: 'Black', way: 'Queenside' },
];

// Castling needs the king and rook on their home squares.
export function possibleCastling(placement: Placement) {
  return CASTLING.filter(({ king, rook, color }) => {
    const white = color === 'White';
    return (
      placement.get(king) === (white ? 'K' : 'k') &&
      placement.get(rook) === (white ? 'R' : 'r')
    );
  }).map(({ right }) => right);
}

// Every castling move that's possible, less the ones turned off.
const castlingOf = (placement: Placement, off: string[]) =>
  possibleCastling(placement)
    .filter((right) => !off.includes(right))
    .join('') || '-';

export const castlingOffIn = (fen: string) =>
  possibleCastling(readBoard(fen)).filter(
    (right) => !fen.split(' ')[2].includes(right),
  );

export function writeFen(placement: Placement, turn: Turn, off: string[]) {
  const rows = RANKS.map((rank) =>
    FILES.map((file) => placement.get(`${file}${rank}`) ?? '1')
      .join('')
      .replace(/1+/g, (gap) => String(gap.length)),
  );
  return `${rows.join('/')} ${turn} ${castlingOf(placement, off)} - 0 1`;
}

// A typed FEN can allow castling the pieces don't.
export function tidyFen(fen: string) {
  const fields = fen.trim().split(' ');
  fields[2] = castlingOf(readBoard(fen.trim()), castlingOffIn(fen.trim()));
  return fields.join(' ');
}

export const isFen = (fen: string) => new Chess().validateFen(fen.trim()).valid;
