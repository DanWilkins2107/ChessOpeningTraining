export function squaresBesidePushedPawn(
  enPassant: string,
  turn: string,
): string[] {
  const file = enPassant.charCodeAt(0);
  const rank = Number(enPassant[1]) + (turn === 'w' ? -1 : 1);
  // One may be off the board, where chess.ts finds no moves.
  return [file - 1, file + 1].map(
    (besideFile) => `${String.fromCharCode(besideFile)}${rank}`,
  );
}
