import { expect, it } from 'vitest';
import { dropAt } from './dropAt';

const folderRow = { id: 'f2', kind: 'folder', parentId: null } as const;
const topMoveTree = { id: 't2', kind: 'move_tree', parentId: null } as const;
const filedMoveTree = { id: 't3', kind: 'move_tree', parentId: 'f2' } as const;
const emptyFolder = { id: 'f3', kind: 'empty_folder', parentId: 'f3' } as const;

it('drops a folder before or after another folder', () => {
  // Given a folder being dragged
  const drag = { id: 'f1', kind: 'folder' } as const;

  // When it is over the upper or lower half of another folder's row
  // Then it would land before or after that folder, at the top level
  expect(dropAt(drag, folderRow, true)).toEqual({
    mode: 'before',
    targetId: 'f2',
    parentId: null,
  });
  expect(dropAt(drag, folderRow, false)).toEqual({
    mode: 'after',
    targetId: 'f2',
    parentId: null,
  });
});

it('drops a folder nowhere over a move tree or an empty folder', () => {
  // Given a folder being dragged
  const drag = { id: 'f1', kind: 'folder' } as const;

  // When it is over a move tree, or a folder's empty placeholder
  // Then it has nowhere to land
  expect(dropAt(drag, topMoveTree, true)).toBeNull();
  expect(dropAt(drag, emptyFolder, true)).toBeNull();
});

it("drops a move tree beside another, in that move tree's folder", () => {
  // Given a move tree being dragged
  const drag = { id: 't1', kind: 'move_tree' } as const;

  // When it is over move trees at the top level and in a folder
  // Then it would land beside them, sharing their parent
  expect(dropAt(drag, topMoveTree, false)).toEqual({
    mode: 'after',
    targetId: 't2',
    parentId: null,
  });
  expect(dropAt(drag, filedMoveTree, true)).toEqual({
    mode: 'before',
    targetId: 't3',
    parentId: 'f2',
  });
});

it('drops a move tree into a folder from its row or its empty placeholder', () => {
  // Given a move tree being dragged
  const drag = { id: 't1', kind: 'move_tree' } as const;

  // When it is over a folder's row, or an empty folder's placeholder
  // Then it would land in that folder
  expect(dropAt(drag, folderRow, true)).toEqual({
    mode: 'into',
    targetId: 'f2',
    parentId: 'f2',
  });
  expect(dropAt(drag, emptyFolder, false)).toEqual({
    mode: 'into',
    targetId: 'f3',
    parentId: 'f3',
  });
});

it('drops a move tree, but not a folder, out to an empty top level', () => {
  // Given a top level with no move trees
  const topLevel = {
    id: 'top_level',
    kind: 'top_level',
    parentId: null,
  } as const;

  // When a move tree or a folder is over its stand-in row
  // Then only the move tree would land there, in no folder
  expect(dropAt({ id: 't3', kind: 'move_tree' }, topLevel, true)).toEqual({
    mode: 'into',
    targetId: 'top_level',
    parentId: null,
  });
  expect(dropAt({ id: 'f1', kind: 'folder' }, topLevel, true)).toBeNull();
});

it("drops nothing over the dragged item's own row", () => {
  // Given a folder and a move tree being dragged
  // When each is over its own row
  // Then neither has anywhere to land
  expect(dropAt({ id: 'f2', kind: 'folder' }, folderRow, true)).toBeNull();
  expect(dropAt({ id: 't2', kind: 'move_tree' }, topMoveTree, true)).toBeNull();
});
