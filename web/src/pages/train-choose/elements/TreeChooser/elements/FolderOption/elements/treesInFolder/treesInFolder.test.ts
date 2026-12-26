import { expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { treesInFolder } from './treesInFolder';

it('finds move trees at any depth, and none from elsewhere', () => {
  // Given a folder two deep, with a tree at each level and two outside it
  const folders = [
    buildRepertoireFolder({ id: 'top' }),
    buildRepertoireFolder({ id: 'inner', parent_id: 'top' }),
    buildRepertoireFolder({ id: 'other' }),
  ];
  const direct = buildRepertoireMoveTree({ id: 't1', folder_id: 'top' });
  const nested = buildRepertoireMoveTree({ id: 't2', folder_id: 'inner' });
  const elsewhere = [
    buildRepertoireMoveTree({ id: 't3', folder_id: 'other' }),
    buildRepertoireMoveTree({ id: 't4', folder_id: null }),
  ];

  // When its trees are found
  const trees = treesInFolder('top', folders, [nested, direct, ...elsewhere]);

  // Then only the two inside it come back
  expect(trees).toEqual([direct, nested]);
});

it('finds nothing in an empty folder', () => {
  // Given an empty folder
  const folders = [buildRepertoireFolder({ id: 'top' })];

  // When its trees are found
  // Then there are none
  expect(treesInFolder('top', folders, [])).toEqual([]);
});
