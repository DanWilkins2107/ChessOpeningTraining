import type { MoveTreeFolder } from './MoveTreeFolder';

export const buildMoveTreeFolder = (
  overrides: Partial<MoveTreeFolder> = {},
): MoveTreeFolder => ({
  id: 'a4f1',
  name: 'London',
  parent_id: null,
  ...overrides,
});
