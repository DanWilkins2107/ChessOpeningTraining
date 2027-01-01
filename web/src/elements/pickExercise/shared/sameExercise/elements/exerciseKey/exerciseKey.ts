import type { Exercise } from '../../../../../../shared/Exercise/Exercise';

export const exerciseKey = ({ type, side, startFen, path }: Exercise) =>
  JSON.stringify([type, side, startFen, path]);
