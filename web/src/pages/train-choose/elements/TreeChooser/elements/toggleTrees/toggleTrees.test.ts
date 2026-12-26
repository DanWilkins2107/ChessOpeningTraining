import { expect, it } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { toggleTrees } from './toggleTrees';

const trees = ['t1', 't2'].map((id) => buildRepertoireMoveTree({ id }));

it.each([
  ['chooses them all when none were chosen', ['x'], ['t1', 't2', 'x']],
  ['chooses the rest when some were chosen', ['t1', 'x'], ['t1', 't2', 'x']],
  ['clears them when all were chosen', ['t1', 't2', 'x'], ['x']],
])('%s', (_, before, after) => {
  // Given what was already chosen, including a tree that isn't toggled
  // When t1 and t2 are toggled
  const chosen = toggleTrees(new Set(before), trees);

  // Then only those two change
  expect([...chosen].sort()).toEqual(after);
});
