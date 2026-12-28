import { Chess } from 'chess.ts';
import { positionKey } from '../positionKey/positionKey.ts';

export const normaliseStartFen = (startFen?: string | null): string =>
  // Fixed move counters, so trees whose FENs differ only in those match.
  `${positionKey(new Chess(startFen ?? undefined).fen())} 0 1`;
