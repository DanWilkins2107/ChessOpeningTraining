// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { Chess } from 'chess.ts';
import { positionKey } from '../positionKey/positionKey';

// One FEN per start position, so trees whose FENs differ only in their move counters match. Empty is the normal start.
export const normaliseStartFen = (startFen?: string | null): string =>
  `${positionKey(new Chess(startFen ?? undefined))} 0 1`;
