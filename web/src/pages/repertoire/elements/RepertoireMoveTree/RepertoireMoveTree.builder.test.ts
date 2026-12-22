import { Side } from '../../../shared/Side/Side';
import type { RepertoireMoveTree } from '../elements/RepertoireMoveTree/RepertoireMoveTree';

export const buildRepertoireMoveTree = (
  overrides: Partial<RepertoireMoveTree> = {},
): RepertoireMoveTree => ({
  id: 'c3d4',
  name: 'Scotch',
  side: Side.White,
  folder_id: null,
  ...overrides,
});
