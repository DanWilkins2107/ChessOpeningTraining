// By side to move: where the other side's pawn lands after moving two squares,
// and the ranks it leaves empty.
export const PAWN_JUMPS: Record<
  string,
  { pawn: string; landsOn: number; empty: number[] }
> = {
  w: { pawn: 'black pawn', landsOn: 5, empty: [6, 7] },
  b: { pawn: 'white pawn', landsOn: 4, empty: [2, 3] },
};
