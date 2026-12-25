// "2." before white's move and "2..." before black's.
export const moveNumberText = (ply: number) =>
  `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? '.' : '...'}`;
