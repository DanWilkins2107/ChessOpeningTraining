import { expect, it } from 'vitest';
import { buildMoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { treesInFolder } from './treesInFolder';

it('finds move trees at any depth, and none from elsewhere', () => {
  // Given a folder two deep, with a tree at each level and two outside it
  const folders = [
    buildMoveTreeFolder({ id: 'top' }),
    buildMoveTreeFolder({ id: 'inner', parent_id: 'top' }),
    buildMoveTreeFolder({ id: 'other' }),
  ];
  const direct = buildMoveTreeSummary({ id: 't1', folder_id: 'top' });
  const nested = buildMoveTreeSummary({ id: 't2', folder_id: 'inner' });
  const elsewhere = [
    buildMoveTreeSummary({ id: 't3', folder_id: 'other' }),
    buildMoveTreeSummary({ id: 't4', folder_id: null }),
  ];

  // When its trees are found
  const trees = treesInFolder('top', folders, [nested, direct, ...elsewhere]);

  // Then only the two inside it come back
  expect(trees).toEqual([direct, nested]);
});

it('finds nothing in an empty folder', () => {
  // Given an empty folder
  const folders = [buildMoveTreeFolder({ id: 'top' })];

  // When its trees are found
  // Then there are none
  expect(treesInFolder('top', folders, [])).toEqual([]);
});
