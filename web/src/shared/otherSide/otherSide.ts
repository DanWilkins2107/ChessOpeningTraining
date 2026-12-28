import { Side } from '../Side/Side.ts';

export const otherSide = (side: Side): Side =>
  side === Side.White ? Side.Black : Side.White;
