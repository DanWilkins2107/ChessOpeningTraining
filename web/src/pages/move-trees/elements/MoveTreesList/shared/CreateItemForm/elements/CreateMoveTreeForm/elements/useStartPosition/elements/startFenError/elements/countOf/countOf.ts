export const countOf = (board: string, piece: string) =>
  board.split(piece).length - 1;
