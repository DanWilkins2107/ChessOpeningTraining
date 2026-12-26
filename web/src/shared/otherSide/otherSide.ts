import { Side } from '../Side/Side';

export const otherSide = (side: Side): Side =>
  side === Side.White ? Side.Black : Side.White;
