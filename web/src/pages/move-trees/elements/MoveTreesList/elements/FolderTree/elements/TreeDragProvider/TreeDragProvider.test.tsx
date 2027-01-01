import { FolderTreeRowsProvider } from '../FolderTreeRowsProvider/FolderTreeRowsProvider';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { DragHandle } from '../../shared/FolderTreeRow/elements/DragHandle/DragHandle';
import { FolderItem } from '../FolderItem/FolderItem';
import { MoveTreeItem } from '../../shared/MoveTreeItem/MoveTreeItem';
import { buildMoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import type { MoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder';
import { TreeDragProvider } from './TreeDragProvider';

// Every row is laid out at 10px across, 100px down, 300px wide and 40px tall,
// so a pointer above 120px is over a row's upper half.
const ROW = new DOMRect(10, 100, 300, 40);
const UPPER = 105;
const LOWER = 135;

const jobavaTree = buildMoveTreeSummary({
  id: 't1',
  name: 'Jobava',
  folder_id: 'f1',
});

// London (f1) holds Sidelines (f3); Caro-Kann (f2) is empty.
const nestingLondon = buildMoveTreeFolder({ id: 'f1' });
const caroKann = buildMoveTreeFolder({ id: 'f2', name: 'Caro-Kann' });
const allFolders = [
  nestingLondon,
  caroKann,
  buildMoveTreeFolder({ id: 'f3', name: 'Sidelines', parent_id: 'f1' }),
];
const filedTrees = [
  jobavaTree,
  buildMoveTreeSummary({ id: 't4', name: 'Gambit', folder_id: 'f3' }),
];
const folderItem = (folder: MoveTreeFolder) => (
  <FolderItem
    key={folder.id}
    folder={folder}
    folders={allFolders}
    moveTrees={filedTrees}
    refetch={() => Promise.resolve()}
  />
);

let pointedAt: Element | null = null;

beforeEach(() => {
  // mock-reason: jsdom lays nothing out, so rows have no size to drag over.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(ROW);
  // jsdom has no hit testing, pointer capture or Web Animations; the stubs
  // point at whichever row the test says, and finish animations at once.
  document.elementFromPoint = () => pointedAt;
  HTMLElement.prototype.setPointerCapture = vi.fn();
  Element.prototype.animate = vi.fn(
    // as-reason: the provider only awaits finished; a whole Animation would
    // mean faking jsdom's missing timeline too.
    () => ({ finished: Promise.resolve() }) as unknown as Animation,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  pointedAt = null;
});

function renderTree(onDrop = vi.fn()) {
  const view = render(
    <TreeDragProvider onDrop={onDrop}>
      <FolderTreeRowsProvider folders={allFolders} trees={filedTrees}>
        <ul>
          {folderItem(nestingLondon)}
          {folderItem(caroKann)}
          <MoveTreeItem
            moveTree={buildMoveTreeSummary({ id: 't2' })}
            refetch={() => Promise.resolve()}
          />
          <MoveTreeItem
            moveTree={buildMoveTreeSummary({ id: 't3', name: 'Sicilian' })}
            refetch={() => Promise.resolve()}
          />
        </ul>
      </FolderTreeRowsProvider>
    </TreeDragProvider>,
    { wrapper: MemoryRouter },
  );
  return { ...view, onDrop };
}

const rowOf = (name: string) =>
  screen.getAllByText(name)[0].closest<HTMLElement>('[data-tree-row]')!;

const handleOf = (name: string) =>
  rowOf(name).querySelector<HTMLElement>('.drag-handle')!;

const ghost = () =>
  document.body.querySelector<HTMLElement>('.tree-drag-ghost');

const pick = (name: string, clientY = UPPER) =>
  fireEvent.pointerDown(handleOf(name), {
    button: 0,
    pointerId: 1,
    clientY,
  });

function hover(name: string | null, clientY: number) {
  pointedAt = name === null ? null : rowOf(name);
  fireEvent.pointerMove(handleOf('Scotch'), { pointerId: 1, clientY });
}

it('lifts a row into a ghost that follows the pointer', () => {
  // Given the tree
  renderTree();

  // When Scotch's handle is pressed 5px into its row
  pick('Scotch');

  // Then its ghost starts over the row
  expect(ghost()).toHaveStyle({ transform: 'translate(10px, 100px)' });

  // When the pointer moves to 300px down
  hover(null, 300);

  // Then the row fades in place, and its ghost sits under the pointer
  expect(rowOf('Scotch')).toHaveClass('tree-row-lifted');
  expect(document.body).toHaveAttribute('data-tree-dragging', '');
  expect(ghost()).toHaveTextContent('Scotch');
  expect(ghost()).not.toHaveAttribute('data-tree-row');
  expect(ghost()).toHaveAttribute('data-tree-ghost', '');
  expect(ghost()).toHaveStyle({
    width: '300px',
    transform: 'translate(10px, 295px)',
  });
});

it('drops a move tree before or after another where the pointer is', () => {
  // Given Scotch is lifted
  const { onDrop } = renderTree();
  pick('Scotch');

  // When it is over the upper half of Sicilian
  hover('Sicilian', UPPER);

  // Then a line shows above Sicilian
  expect(rowOf('Sicilian')).toHaveClass('tree-drop-before');

  // When it moves to exactly halfway down
  hover('Sicilian', 120);

  // Then the line shows below Sicilian
  expect(rowOf('Sicilian')).toHaveClass('tree-drop-after');

  // When it moves to the lower half, and is let go
  hover('Sicilian', LOWER);
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then it is dropped after Sicilian, at the top level
  expect(onDrop).toHaveBeenCalledWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'after', targetId: 't3', parentId: null },
  );
  expect(rowOf('Sicilian')).not.toHaveClass('tree-drop-after');
  expect(rowOf('Scotch')).not.toHaveClass('tree-row-lifted');
  expect(document.body).not.toHaveAttribute('data-tree-dragging');
});

it('fades the ghost out where it was dropped', async () => {
  // Given Scotch is lifted over Sicilian
  renderTree();
  pick('Scotch');
  hover('Sicilian', UPPER);

  // When it is let go
  await act(async () => {
    fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });
  });

  // Then the ghost fades away
  expect(Element.prototype.animate).toHaveBeenCalledWith([{ opacity: 0 }], {
    duration: 150,
  });
  expect(ghost()).toBeNull();
});

it('drops a move tree beside one in a folder, into that folder', () => {
  // Given Scotch is lifted
  const { onDrop } = renderTree();
  fireEvent.click(screen.getByRole('button', { name: 'London' }));
  pick('Scotch');

  // When it is let go over the upper half of Jobava, in London
  hover('Jobava', UPPER);
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then it is dropped before Jobava, in London
  expect(onDrop).toHaveBeenCalledWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'before', targetId: 't1', parentId: 'f1' },
  );
});

it('outlines a folder a move tree would drop into, opening it after a moment', () => {
  // Given Scotch is lifted
  vi.useFakeTimers();
  const { onDrop } = renderTree();
  pick('Scotch');

  // When it is held over closed London
  hover('London', UPPER);

  // Then London is outlined, and only it opens after 600ms
  expect(rowOf('London')).toHaveClass('tree-drop-into');
  const toggle = screen.getByRole('button', { name: 'London' });
  act(() => vi.advanceTimersByTime(599));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  act(() => vi.advanceTimersByTime(1));
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('button', { name: 'Caro-Kann' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );

  // When it is let go
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then it is dropped into London
  expect(onDrop).toHaveBeenCalledWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'into', targetId: 'f1', parentId: 'f1' },
  );
});

it('leaves a folder closed when the pointer moves on before it opens', () => {
  // Given Scotch is lifted, and held over closed London for a moment
  vi.useFakeTimers();
  renderTree();
  pick('Scotch');
  hover('London', UPPER);
  act(() => vi.advanceTimersByTime(599));

  // When it moves on to Sicilian
  hover('Sicilian', UPPER);
  act(() => vi.advanceTimersByTime(600));

  // Then London stays closed
  expect(screen.getByRole('button', { name: 'London' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

it('drops a move tree into an empty folder from its placeholder', () => {
  // Given Scotch is lifted, and empty Caro-Kann is open
  const { onDrop } = renderTree();
  fireEvent.click(screen.getByRole('button', { name: 'Caro-Kann' }));
  pick('Scotch');

  // When it is let go over Caro-Kann's placeholder
  hover('Empty folder', UPPER);
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then it is dropped into Caro-Kann
  expect(onDrop).toHaveBeenCalledWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'into', targetId: 'f2', parentId: 'f2' },
  );
});

it('reorders folders among folders', () => {
  // Given Caro-Kann is lifted
  const { onDrop } = renderTree();
  pick('Caro-Kann');

  // When it is let go over the upper half of London
  pointedAt = rowOf('London');
  fireEvent.pointerMove(handleOf('Caro-Kann'), {
    pointerId: 1,
    clientY: UPPER,
  });
  fireEvent.pointerUp(handleOf('Caro-Kann'), { pointerId: 1 });

  // Then it is dropped before London
  expect(onDrop).toHaveBeenCalledWith(
    { id: 'f2', kind: 'folder' },
    { mode: 'before', targetId: 'f1', parentId: null },
  );
});

it('drops a folder beside a subfolder, into the folder that holds it', () => {
  // Given Caro-Kann is lifted
  const { onDrop } = renderTree();
  fireEvent.click(screen.getByRole('button', { name: 'London' }));
  pick('Caro-Kann');

  // When it is let go over the lower half of Sidelines, in London
  hover('Sidelines', LOWER);
  fireEvent.pointerUp(handleOf('Caro-Kann'), { pointerId: 1 });

  // Then it is dropped after Sidelines, in London
  expect(onDrop).toHaveBeenCalledWith(
    { id: 'f2', kind: 'folder' },
    { mode: 'after', targetId: 'f3', parentId: 'f1' },
  );
});

it('never drops a folder inside itself', () => {
  // Given London is lifted over Caro-Kann
  const { onDrop } = renderTree();
  fireEvent.click(screen.getByRole('button', { name: 'London' }));
  pick('London');
  hover('Caro-Kann', LOWER);

  // When it moves over its own subfolder, and is let go
  hover('Sidelines', LOWER);
  expect(rowOf('Sidelines')).not.toHaveClass('tree-drop-after');
  fireEvent.pointerUp(handleOf('London'), { pointerId: 1 });

  // Then nothing is dropped
  expect(onDrop).not.toHaveBeenCalled();
});

it('keeps the last drop while the pointer is between rows', () => {
  // Given Scotch is lifted over Sicilian's lower half
  const { onDrop } = renderTree();
  pick('Scotch');
  hover('Sicilian', LOWER);

  // When the pointer is over no row, and lets go
  hover(null, 200);
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then it still drops after Sicilian
  expect(onDrop).toHaveBeenCalledWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'after', targetId: 't3', parentId: null },
  );
});

it('puts the row back when let go where it cannot land', () => {
  // Given Scotch is lifted
  const { onDrop } = renderTree();
  pick('Scotch');

  // When it is let go over its own row
  hover('Scotch', UPPER);
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then nothing is dropped and the ghost is gone
  expect(onDrop).not.toHaveBeenCalled();
  expect(ghost()).toBeNull();
  expect(rowOf('Scotch')).not.toHaveClass('tree-row-lifted');
});

it('puts the row back when the pointer is cancelled', () => {
  // Given Scotch is lifted over Sicilian
  const { onDrop } = renderTree();
  pick('Scotch');
  hover('Sicilian', UPPER);

  // When the browser cancels the pointer
  fireEvent.pointerCancel(handleOf('Scotch'), { pointerId: 1 });

  // Then nothing is dropped and the ghost is gone
  expect(onDrop).not.toHaveBeenCalled();
  expect(ghost()).toBeNull();
  expect(rowOf('Sicilian')).not.toHaveClass('tree-drop-before');
});

it('still drops a row that moved in the list mid-drag', () => {
  // Given Scotch is lifted, below London
  const onDrop = vi.fn();
  const scotch = (
    <MoveTreeItem
      key="t2"
      moveTree={buildMoveTreeSummary({ id: 't2' })}
      refetch={() => Promise.resolve()}
    />
  );
  const tree = (rows: ReactNode[]) => (
    <TreeDragProvider onDrop={onDrop}>
      <FolderTreeRowsProvider folders={allFolders} trees={filedTrees}>
        <ul>{rows}</ul>
      </FolderTreeRowsProvider>
    </TreeDragProvider>
  );
  const { rerender } = render(tree([folderItem(nestingLondon), scotch]), {
    wrapper: MemoryRouter,
  });
  pick('Scotch');

  // When a failed save swaps the rows, and Scotch is let go over London with
  // the pointer away from its handle
  rerender(tree([scotch, folderItem(nestingLondon)]));
  pointedAt = rowOf('London');
  const list = screen.getAllByRole('list')[0];
  fireEvent.pointerMove(list, { pointerId: 1, clientY: UPPER });
  fireEvent.pointerUp(list, { pointerId: 1 });

  // Then it drops into London, and nothing stays lifted
  expect(onDrop).toHaveBeenCalledExactlyOnceWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'into', targetId: 'f1', parentId: 'f1' },
  );
  expect(document.body).not.toHaveAttribute('data-tree-dragging');
  expect(rowOf('Scotch')).not.toHaveClass('tree-row-lifted');

  // And the pointer was held by something that outlives the row's move
  const [holder] = vi.mocked(HTMLElement.prototype.setPointerCapture).mock
    .contexts;
  expect(holder).toContainElement(list);
});

it('ignores other buttons, and pointer moves with nothing lifted', () => {
  // Given the tree
  const { onDrop } = renderTree();

  // When Scotch's handle is right-clicked, then the pointer moves and lifts
  fireEvent.pointerDown(handleOf('Scotch'), { button: 2 });
  hover('Sicilian', UPPER);
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });
  fireEvent.pointerCancel(handleOf('Scotch'), { pointerId: 1 });

  // Then nothing lifts or drops
  expect(ghost()).toBeNull();
  expect(rowOf('Sicilian')).not.toHaveClass('tree-drop-before');
  expect(onDrop).not.toHaveBeenCalled();
});

it('ignores a second finger while a row is already lifted', () => {
  // Given Scotch is lifted over London
  const { onDrop } = renderTree();
  pick('Scotch');
  hover('London', UPPER);
  const transform = ghost()?.style.transform;

  // When a second finger presses Sicilian's handle
  const secondFinger = { button: 0, pointerId: 2, clientY: LOWER };
  fireEvent.pointerDown(handleOf('Sicilian'), secondFinger);

  // Then only Scotch is lifted
  expect(document.querySelectorAll('.tree-drag-ghost')).toHaveLength(1);
  expect(ghost()).toHaveTextContent('Scotch');
  expect(rowOf('Sicilian')).not.toHaveClass('tree-row-lifted');

  // When the second finger moves over Sicilian, then lifts or is cancelled
  pointedAt = rowOf('Sicilian');
  fireEvent.pointerMove(handleOf('Sicilian'), secondFinger);
  fireEvent.pointerUp(handleOf('Sicilian'), secondFinger);
  fireEvent.pointerCancel(handleOf('Sicilian'), secondFinger);

  // Then Scotch stays lifted where it was, over London
  expect(onDrop).not.toHaveBeenCalled();
  expect(ghost()?.style.transform).toBe(transform);
  expect(rowOf('London')).toHaveClass('tree-drop-into');

  // When the first finger lifts
  fireEvent.pointerUp(handleOf('Scotch'), { pointerId: 1 });

  // Then Scotch drops into London
  expect(onDrop).toHaveBeenCalledExactlyOnceWith(
    { id: 't2', kind: 'move_tree' },
    { mode: 'into', targetId: 'f1', parentId: 'f1' },
  );
});

it('neither follows the link nor toggles the folder when the handle is clicked', () => {
  // Given the tree
  renderTree();

  // When the handles of Scotch and London are clicked
  fireEvent.click(handleOf('Scotch'));
  fireEvent.click(handleOf('London'));

  // Then Scotch's handle is outside its link, and London stays closed
  expect(handleOf('Scotch').closest('a')).toBeNull();
  expect(screen.getByRole('button', { name: 'London' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

it('keeps a press on the handle from anything around it', () => {
  // Given a row inside something that listens for presses
  const onOuterPress = vi.fn();
  render(
    <div onPointerDown={onOuterPress}>
      <TreeDragProvider onDrop={vi.fn()}>
        <FolderTreeRowsProvider folders={[]} trees={[]}>
          <MoveTreeItem
            moveTree={buildMoveTreeSummary()}
            refetch={() => Promise.resolve()}
          />
        </FolderTreeRowsProvider>
      </TreeDragProvider>
    </div>,
    { wrapper: MemoryRouter },
  );

  // When its handle is pressed
  const pressAllowed = pick('Scotch');

  // Then the browser's own press is stopped, and nothing outside hears it
  expect(pressAllowed).toBe(false);
  expect(onOuterPress).not.toHaveBeenCalled();
});

it('lifts a handle that sits in no row on its own', () => {
  // Given a handle outside any row
  render(
    <TreeDragProvider onDrop={vi.fn()}>
      <DragHandle item={{ id: 't9', kind: 'move_tree' }} />
    </TreeDragProvider>,
  );

  // When it is pressed
  fireEvent.pointerDown(document.querySelector('.drag-handle')!, {
    button: 0,
  });

  // Then the ghost is the handle alone
  expect(ghost()).toHaveClass('drag-handle');
});

it('leaves no ghost or grabbing cursor when unmounted mid-drag', () => {
  // Given Scotch is lifted
  const { unmount } = renderTree();
  pick('Scotch');

  // When the tree goes away
  unmount();

  // Then the ghost and the grabbing cursor go too
  expect(ghost()).toBeNull();
  expect(document.body).not.toHaveAttribute('data-tree-dragging');
});
