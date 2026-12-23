type NumberedMove = { san: string; number?: string };

// Numbers a line as PGN does: before each white move, and before a black move
// that starts the line.
export function numberedMoves(fen: string, moves: string[]): NumberedMove[] {
  const [, turn, , , , fullMove] = fen.split(' ');
  const blackStarts = turn === 'b' ? 1 : 0;

  return moves.map((san, index) => {
    const ply = index + blackStarts;
    const number = Number(fullMove) + Math.floor(ply / 2);
    if (ply % 2 === 0) return { san, number: `${number}.` };
    return index === 0 ? { san, number: `${number}...` } : { san };
  });
}
