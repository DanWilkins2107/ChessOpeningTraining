import { isUserPly, type Side } from './isUserPly.ts';

export const userMoveCount = (path: string[], side: Side) =>
  path.filter((_, ply) => isUserPly(ply, side)).length;
