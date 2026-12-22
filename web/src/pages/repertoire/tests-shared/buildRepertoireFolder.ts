import type { RepertoireFolder } from '../elements/RepertoireFolder/RepertoireFolder';

export const buildRepertoireFolder = (
  overrides: Partial<RepertoireFolder> = {},
): RepertoireFolder => ({
  id: 'a4f1',
  name: 'London',
  parent_id: null,
  ...overrides,
});
