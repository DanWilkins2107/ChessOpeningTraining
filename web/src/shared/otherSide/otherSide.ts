// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { Side } from '../Side/Side';

export const otherSide = (side: Side): Side =>
  side === Side.White ? Side.Black : Side.White;
