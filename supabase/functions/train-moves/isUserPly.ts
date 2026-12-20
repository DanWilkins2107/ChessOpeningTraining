export type Side = 'white' | 'black';

export const isUserPly = (ply: number, side: Side) =>
  (ply % 2 === 0) === (side === 'white');
