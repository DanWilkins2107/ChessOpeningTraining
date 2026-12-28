import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { buildRepertoireFolder } from '../../../../../../../../shared/RepertoireFolder/RepertoireFolder.builder.test';
import { buildRepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { FolderItem } from './FolderItem';
import { setSmallScreen } from '../../../../../../tests-shared/setSmallScreen';
import { TreeDragContext } from '../../shared/TreeDragContext/TreeDragContext';
import type { TreeDragState } from '../../shared/TreeDragState/TreeDragState';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';

afterEach(() => setSmallScreen(false));

const londonFolder = buildRepertoireFolder({ id: 'a4f1', name: 'London' });
const sidelines = buildRepertoireFolder({
  id: 'b2c3',
  name: 'Sidelines',
  parent_id: 'a4f1',
});
const jobava = buildRepertoireMoveTree({
  id: 'e5f6',
  name: 'Jobava',
  folder_id: 'a4f1',
});

function renderFolder(moveTrees: RepertoireMoveTree[]) {
  render(
    <QueryClientProvider client={createQueryClient()}>
      <MemoryRouter>
        <ul>
          <FolderItem
            folder={londonFolder}
            folders={[londonFolder, sidelines]}
            moveTrees={moveTrees}
            refetch={() => Promise.resolve()}
          />
        </ul>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return screen.getByRole('button', { name: 'London' });
}

it('shows the folder name beside a folder icon, collapsed', () => {
  // Given a folder called London with a move tree
  // When its row renders
  const row = renderFolder([jobava]);

  // Then the row holds the name and the folder icon, and hides its trees
  expect(row.querySelector('.folder-tile')).toBeInTheDocument();
  expect(row).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('expands in place to list its move trees, and collapses again', () => {
  // Given a collapsed folder with a move tree
  const row = renderFolder([jobava]);

  // When the folder is clicked
  fireEvent.click(row);

  // Then its move trees are listed beneath it
  expect(row).toHaveAttribute('aria-expanded', 'true');
  const children = document.getElementById(
    row.getAttribute('aria-controls') ?? '',
  );
  const jobavaLink = screen.getByRole('link', { name: /Jobava/ });
  expect(children).toContainElement(jobavaLink);
  expect(jobavaLink).toHaveAttribute('href', '/tree/e5f6');

  // When it is clicked again
  fireEvent.click(row);

  // Then the move trees are hidden
  expect(row).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('lists its subfolders before its move trees, each opening in place', () => {
  // Given an open folder with a subfolder that holds a move tree
  const gambit = buildRepertoireMoveTree({
    id: 'd7e8',
    name: 'Gambit',
    folder_id: 'b2c3',
  });
  fireEvent.click(renderFolder([jobava, gambit]));
  const subfolder = screen.getByRole('button', { name: 'Sidelines' });
  expect(
    subfolder.compareDocumentPosition(
      screen.getByRole('link', { name: /Jobava/ }),
    ),
  ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  expect(
    screen.queryByRole('link', { name: /Gambit/ }),
  ).not.toBeInTheDocument();

  // When the subfolder is clicked
  fireEvent.click(subfolder);

  // Then its own move tree shows
  expect(screen.getByRole('link', { name: /Gambit/ })).toBeInTheDocument();
});

it('says so when a folder is empty', () => {
  // Given a folder holding only an empty subfolder

  // When it renders
  renderFolder([]);

  // Then only the subfolder says it is empty
  expect(screen.getAllByText('Empty folder')).toHaveLength(1);
});

it.each([
  { button: 'New move tree in London', field: 'Move tree name' },
  { button: 'New folder in London', field: 'Folder name' },
])('names a new item inside the folder from $button', ({ button, field }) => {
  // Given a collapsed folder
  const row = renderFolder([]);
  const opener = screen.getByRole('button', { name: button });

  // When the button is pressed
  fireEvent.click(opener);

  // Then the folder opens on the naming row, ready to type
  expect(row).toHaveAttribute('aria-expanded', 'true');
  expect(opener).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('textbox', { name: field })).toHaveFocus();

  // When Escape is pressed
  fireEvent.keyDown(screen.getByLabelText(field), { key: 'Escape' });

  // Then the row closes, with focus back on the button and the folder open
  expect(screen.queryByLabelText(field)).not.toBeInTheDocument();
  expect(opener).toHaveFocus();
  expect(row).toHaveAttribute('aria-expanded', 'true');
});

it('closes the naming row when its button is pressed again', () => {
  // Given a folder with a subfolder being named
  renderFolder([]);
  const opener = screen.getByRole('button', { name: 'New folder in London' });
  fireEvent.click(opener);

  // When the button is pressed again
  fireEvent.click(opener);

  // Then the naming row is gone
  expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
  expect(opener).toHaveAttribute('aria-expanded', 'false');
});

it.each([{ button: 'New folder in London' }, { button: 'London' }])(
  'shows a half-typed name again when $button reopens its folder',
  ({ button }) => {
    // Given a half-typed subfolder name in a folder since closed
    const row = renderFolder([]);
    const opener = screen.getByRole('button', { name: 'New folder in London' });
    fireEvent.click(opener);
    fireEvent.change(screen.getByLabelText('Folder name'), {
      target: { value: 'Side' },
    });
    row.focus();
    fireEvent.click(row);
    expect(row).toHaveFocus();
    expect(opener).toHaveAttribute('aria-expanded', 'false');

    // When the folder is opened again
    fireEvent.click(screen.getByRole('button', { name: button }));

    // Then the name is still there, ready to type
    expect(row).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByLabelText('Folder name')).toHaveValue('Side');
    expect(screen.getByLabelText('Folder name')).toHaveFocus();
  },
);

function renderFolderDuring(dragState: Pick<TreeDragState, 'drag' | 'drop'>) {
  render(
    <TreeDragContext value={{ ...dragState, handleProps: () => ({}) }}>
      <ul>
        <FolderItem
          folder={londonFolder}
          folders={[londonFolder, sidelines]}
          moveTrees={[]}
          refetch={() => Promise.resolve()}
        />
      </ul>
    </TreeDragContext>,
  );
  const toggle = screen.getByRole('button', { name: 'London' });
  return {
    toggle,
    row: toggle.closest('[data-tree-row]'),
    item: toggle.closest('li'),
  };
}

it('marks a drop after it below its contents while open', () => {
  // Given a closed folder that a dragged folder would land after
  const { toggle, row, item } = renderFolderDuring({
    drag: { id: 'c9d0', kind: 'folder' },
    drop: { mode: 'after', targetId: 'a4f1', parentId: null },
  });
  expect(row).toHaveClass('tree-drop-after');
  expect(item).not.toHaveClass('tree-drop-after');

  // When it is opened
  fireEvent.click(toggle);

  // Then the whole item is marked, not its row
  expect(item).toHaveClass('tree-drop-after');
  expect(row).not.toHaveClass('tree-drop-after');
});

it('leaves an open folder unmarked when the drop is after another', () => {
  // Given a dragged folder that would land after another folder
  const { toggle, item } = renderFolderDuring({
    drag: { id: 'c9d0', kind: 'folder' },
    drop: { mode: 'after', targetId: 'f0f0', parentId: null },
  });

  // When this folder is opened
  fireEvent.click(toggle);

  // Then it is not marked
  expect(item).not.toHaveClass('tree-drop-after');
});

it('stays faded as the lifted folder while open and marked', () => {
  // Given a lifted folder that is also the one to land after
  const { toggle, row } = renderFolderDuring({
    drag: { id: 'a4f1', kind: 'folder' },
    drop: { mode: 'after', targetId: 'a4f1', parentId: null },
  });

  // When it is opened
  fireEvent.click(toggle);

  // Then its row is still faded
  expect(row).toHaveClass('tree-row-lifted');
});

it.each(['New move tree', 'New folder'])(
  'says which folder %s adds to, in a modal on a small screen',
  (item) => {
    // Given a folder on a small screen
    setSmallScreen(true);
    renderFolder([]);

    // When something new is opened in it
    fireEvent.click(screen.getByRole('button', { name: `${item} in London` }));

    // Then the modal names the folder, and isn't inside the folder's contents
    const modal = screen.getByRole('dialog', { name: item });
    expect(modal).toHaveAccessibleDescription('In London');
    expect(modal.closest('.reveal')).toBeNull();
  },
);
