import { FILES } from '../files/files.constants';
import { Side } from '../Side/Side';
import { RANKS } from './boardAxes.constants';

export const boardAxes = (orientation: Side) =>
  orientation === Side.White
    ? { files: FILES, ranks: RANKS }
    : { files: [...FILES].reverse(), ranks: [...RANKS].reverse() };
