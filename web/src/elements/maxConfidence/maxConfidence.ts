// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import { Side } from '../../shared/Side/Side';

const USER_MAX_CONFIDENCE = 5;
const OPPONENT_MAX_CONFIDENCE = 2;

export const maxConfidence = (ply: number, side: Side) =>
  (ply % 2 === 1) === (side === Side.White)
    ? USER_MAX_CONFIDENCE
    : OPPONENT_MAX_CONFIDENCE;
