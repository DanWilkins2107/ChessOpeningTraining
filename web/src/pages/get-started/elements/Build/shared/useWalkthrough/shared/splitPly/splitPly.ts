/** How many moves a line shares with another before it splits off. */
export const splitPly = (line: string[], other: string[]) =>
  line.findIndex((san, ply) => san !== other[ply]);
