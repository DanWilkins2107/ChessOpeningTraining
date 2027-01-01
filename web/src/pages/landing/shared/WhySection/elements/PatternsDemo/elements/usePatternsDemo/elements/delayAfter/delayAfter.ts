import type { Pattern } from '../../../../../../../pattern/pattern';
import { moveCount } from '../../shared/moveCount/moveCount';
import {
  AFTER_MOVE_MS,
  BEFORE_MOVE_MS,
  BETWEEN_MOVES_MS,
  PAUSE_MS,
} from './delayAfter.constants';

export function delayAfter(pattern: Pattern, movesPlayed: number) {
  if (movesPlayed === moveCount(pattern)) return AFTER_MOVE_MS;
  if (movesPlayed === 0) return BEFORE_MOVE_MS;
  if (movesPlayed === pattern.pause?.afterMoves) return PAUSE_MS;
  return BETWEEN_MOVES_MS;
}
