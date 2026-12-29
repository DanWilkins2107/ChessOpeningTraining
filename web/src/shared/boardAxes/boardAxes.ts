import { FILES } from '../files/files.constants';
import { Side } from '../Side/Side';

const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

/** The files from left to right and the ranks from top to bottom. */
export const boardAxes = (orientation: Side) =>
  orientation === Side.White
    ? { files: FILES, ranks: RANKS }
    : { files: [...FILES].reverse(), ranks: [...RANKS].reverse() };
