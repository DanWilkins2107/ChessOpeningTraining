export const moveNumberText = (ply: number) =>
  `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? '.' : '...'}`;
