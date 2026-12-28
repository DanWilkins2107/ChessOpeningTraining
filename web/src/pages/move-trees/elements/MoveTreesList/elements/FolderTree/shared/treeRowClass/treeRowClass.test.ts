import { expect, it } from 'vitest';
import { treeRowClass } from './treeRowClass';

it('is a plain row when nothing is dragged', () => {
  // Given no drag
  // When a row's classes are worked out
  // Then it is just a row
  expect(treeRowClass('t1', { drag: null, drop: null })).toBe('tree-row');
});

it('fades the lifted row', () => {
  // Given t1 is lifted with nowhere to land yet
  // When t1's and t2's classes are worked out
  const state = { drag: { id: 't1', kind: 'move_tree' }, drop: null } as const;

  // Then only t1 is lifted
  expect(treeRowClass('t1', state)).toBe('tree-row tree-row-lifted');
  expect(treeRowClass('t2', state)).toBe('tree-row');
});

it('marks the row the drag would land beside or into', () => {
  // Given t1 is lifted over t2, f1 and t3 in turn
  const drag = { id: 't1', kind: 'move_tree' } as const;
  const over = (mode: 'before' | 'after' | 'into', targetId: string) => ({
    drag,
    drop: { mode, targetId, parentId: null },
  });

  // When the targets' classes are worked out
  // Then each is marked for its drop, and other rows are not
  expect(treeRowClass('t2', over('before', 't2'))).toBe(
    'tree-row tree-drop-before',
  );
  expect(treeRowClass('t3', over('after', 't3'))).toBe(
    'tree-row tree-drop-after',
  );
  expect(treeRowClass('f1', over('into', 'f1'))).toBe(
    'tree-row tree-drop-into',
  );
  expect(treeRowClass('t2', over('into', 'f1'))).toBe('tree-row');
});
