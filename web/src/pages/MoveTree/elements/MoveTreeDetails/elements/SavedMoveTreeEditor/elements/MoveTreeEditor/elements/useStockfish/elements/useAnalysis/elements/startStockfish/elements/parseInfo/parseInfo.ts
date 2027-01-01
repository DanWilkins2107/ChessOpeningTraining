import type { UciLine } from '../../../../../../shared/UciLine/UciLine';
import { INFO_MESSAGE_PATTERN } from './parseInfo.constants';

export function parseInfo(message: string): UciLine | null {
  const match = INFO_MESSAGE_PATTERN.exec(message);
  if (match === null) return null;
  const [, depth, rank, unit, value, moves] = match;
  return {
    rank: Number(rank),
    depth: Number(depth),
    score:
      unit === 'mate' ? { mate: Number(value) } : { centipawns: Number(value) },
    moves: moves.split(' '),
  };
}
