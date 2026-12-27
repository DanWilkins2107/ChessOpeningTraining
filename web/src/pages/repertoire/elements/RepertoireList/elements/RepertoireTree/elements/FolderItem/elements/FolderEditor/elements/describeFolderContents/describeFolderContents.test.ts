import { expect, it } from 'vitest';
import { buildRepertoireFolder } from '../../../../../../../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { describeFolderContents } from './describeFolderContents';

const folderIn = (parent_id: string | null, id: string) =>
  buildRepertoireFolder({ id, parent_id });

const treeIn = (folder_id: string | null, id: string) =>
  buildRepertoireMoveTree({ id, folder_id });

it('counts everything inside at any depth, and nothing outside', () => {
  // Given a folder with nested folders and trees, beside others
  const folders = [
    folderIn(null, 'top'),
    folderIn('top', 'child'),
    folderIn('child', 'grandchild'),
    folderIn(null, 'other'),
  ];
  const moveTrees = [
    treeIn('top', 'a'),
    treeIn('grandchild', 'b'),
    treeIn('other', 'c'),
    treeIn(null, 'd'),
  ];

  // When its contents are counted
  const contents = describeFolderContents('top', folders, moveTrees);

  // Then only what is inside counts
  expect(contents).toBe('2 subfolders and 2 move trees');
});

it.each([
  { inside: ['child'], trees: [], says: '1 subfolder' },
  { inside: [], trees: ['a'], says: '1 move tree' },
  { inside: [], trees: [], says: '' },
])('says "$says" when that is all there is', ({ inside, trees, says }) => {
  // Given a folder
  const folders = [
    folderIn(null, 'top'),
    ...inside.map((id) => folderIn('top', id)),
  ];
  const moveTrees = trees.map((id) => treeIn('top', id));

  // When its contents are counted
  const contents = describeFolderContents('top', folders, moveTrees);

  // Then it names only what is there
  expect(contents).toBe(says);
});
