import { expect, it } from 'vitest';
import type { Repertoire } from '../../../../../../../../../../shared/Repertoire/Repertoire';
import { movedRepertoire } from './movedRepertoire';

const repertoire = (): Repertoire => ({
  folders: [
    { id: 'f1', name: 'London', parent_id: null },
    { id: 'f2', name: 'Caro-Kann', parent_id: null },
  ],
  move_trees: [
    { id: 't1', name: 'Jobava', side: 'white', folder_id: 'f1' },
    { id: 't2', name: 'Scotch', side: 'white', folder_id: null },
  ],
});

it('reorders a folder, leaving the move trees alone', () => {
  // Given London then Caro-Kann
  // When London is dropped after Caro-Kann
  const moved = movedRepertoire(
    repertoire(),
    { id: 'f1', kind: 'folder' },
    { mode: 'after', targetId: 'f2', parentId: null },
  );

  // Then Caro-Kann comes first, and London is at position 1 of the top level
  expect(moved?.repertoire.folders.map(({ name }) => name)).toEqual([
    'Caro-Kann',
    'London',
  ]);
  expect(moved?.repertoire.move_trees).toEqual(repertoire().move_trees);
  expect(moved).toMatchObject({ parentId: null, position: 1 });
});

it('moves a move tree into a folder, leaving the folders alone', () => {
  // Given Scotch at the top level
  // When it is dropped into London
  const moved = movedRepertoire(
    repertoire(),
    { id: 't2', kind: 'move_tree' },
    { mode: 'into', targetId: 'f1', parentId: 'f1' },
  );

  // Then Scotch is filed after Jobava in London
  expect(moved?.repertoire.move_trees).toEqual([
    { id: 't1', name: 'Jobava', side: 'white', folder_id: 'f1' },
    { id: 't2', name: 'Scotch', side: 'white', folder_id: 'f1' },
  ]);
  expect(moved?.repertoire.folders).toEqual(repertoire().folders);
  expect(moved).toMatchObject({ parentId: 'f1', position: 1 });
});

it('returns null when the drop changes nothing', () => {
  // Given Jobava alone in London, and Caro-Kann already after London
  // When Jobava is dropped into London, or Caro-Kann after London
  // Then nothing moves
  expect(
    movedRepertoire(
      repertoire(),
      { id: 't1', kind: 'move_tree' },
      { mode: 'into', targetId: 'f1', parentId: 'f1' },
    ),
  ).toBeNull();
  expect(
    movedRepertoire(
      repertoire(),
      { id: 'f2', kind: 'folder' },
      { mode: 'after', targetId: 'f1', parentId: null },
    ),
  ).toBeNull();
});
