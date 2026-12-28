import { Side } from '../Side/Side';
import type { MoveTreeSummary } from './MoveTreeSummary';

export const buildMoveTreeSummary = (
  overrides: Partial<MoveTreeSummary> = {},
): MoveTreeSummary => ({
  id: 'c3d4',
  name: 'Scotch',
  side: Side.White,
  folder_id: null,
  ...overrides,
});
