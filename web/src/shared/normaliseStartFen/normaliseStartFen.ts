import { Chess } from 'chess.ts';
import { positionKey } from '../positionKey/positionKey.ts';

export const normaliseStartFen = (startFen?: string | null): string =>
  `${positionKey(new Chess(startFen ?? undefined))} 0 1`;
