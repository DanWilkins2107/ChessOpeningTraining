import { Side } from '../../../Side/Side';
import { whoseMove } from '../../../whoseMove/whoseMove';

export const sideToMove = (startFen: string, position: string[]) =>
  whoseMove(Side.White, startFen, position.length) === 'own'
    ? Side.White
    : Side.Black;
