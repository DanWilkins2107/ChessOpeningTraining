import type { Pattern } from '../../../../../../../pattern/pattern';
import { moveCount } from '../../shared/moveCount/moveCount';

export function attackAfter(pattern: Pattern, movesPlayed: number) {
  if (movesPlayed === moveCount(pattern)) return pattern;
  if (movesPlayed === pattern.pause?.afterMoves) return pattern.pause;
  return undefined;
}
