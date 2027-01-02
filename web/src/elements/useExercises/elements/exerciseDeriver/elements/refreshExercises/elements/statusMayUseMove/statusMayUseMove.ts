import type { Exercise } from '../../../../../../../../shared/Exercise/Exercise';
import { startsWith } from './elements/startsWith/startsWith';

export const statusMayUseMove = (
  { type, side, path }: Exercise,
  move: Pick<Exercise, 'side' | 'path'>,
) =>
  (side === move.side || type === 'otherColour') &&
  (startsWith(path, move.path) || startsWith(move.path, path));
