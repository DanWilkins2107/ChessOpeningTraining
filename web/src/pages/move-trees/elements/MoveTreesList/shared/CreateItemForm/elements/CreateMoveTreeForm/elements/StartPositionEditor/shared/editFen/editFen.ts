type FenParts = { board: string; turn: string; castling: string[] };

/** Changes part of a FEN, and drops the moves that led to the old position. */
export function editFen(fen: string, changes: Partial<FenParts>): string {
  const [board, turn, castling] = fen.split(' ');
  const next = { board, turn, castling: [castling], ...changes };
  return `${next.board} ${next.turn} ${next.castling.join('') || '-'} - 0 1`;
}
