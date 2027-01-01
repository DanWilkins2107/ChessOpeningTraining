import type { PieceSymbol } from 'chess.ts';

export const PROMOTION_CHOICES: { piece: PieceSymbol; name: string }[] = [
  { piece: 'q', name: 'queen' },
  { piece: 'r', name: 'rook' },
  { piece: 'b', name: 'bishop' },
  { piece: 'n', name: 'knight' },
];
