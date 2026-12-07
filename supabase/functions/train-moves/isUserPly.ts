export type Side = 'white' | 'black';

// Plies count from 0, so white plays the even ones.
export const isUserPly = (ply: number, side: Side) =>
  (ply % 2 === 0) === (side === 'white');
