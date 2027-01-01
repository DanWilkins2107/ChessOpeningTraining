import { FolderTreeRowsProvider } from '../FolderTreeRowsProvider/FolderTreeRowsProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it } from 'vitest';
import { createQueryClient } from '../../../../../../../../elements/createQueryClient/createQueryClient';
import { buildMoveTreeFolder } from '../../../../../../../../shared/MoveTreeFolder/MoveTreeFolder.builder.test';
import { buildMoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { FolderItem } from './FolderItem';
import { pickFromRowMenu } from '../../../../../../../../tests-shared/pickFromRowMenu';
import { setSmallScreen } from '../../../../../../tests-shared/setSmallScreen';
import { TreeDragContext } from '../../shared/TreeDragContext/TreeDragContext';
import type { TreeDragState } from '../../shared/TreeDragState/TreeDragState';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';

afterEach(() => setSmallScreen(false));

const londonFolder = buildMoveTreeFolder({ id: 'a4f1', name: 'London' });
const sidelines = buildMoveTreeFolder({
  id: 'b2c3',
  name: 'Sidelines',
  parent_id: 'a4f1',
});
const jobava = buildMoveTreeSummary({
  id: 'e5f6',
  name: 'Jobava',
  folder_id: 'a4f1',
});

function renderFolder(moveTrees: MoveTreeSummary[]) {
  render(
    <QueryClientProvider client={createQueryClient()}>
      <MemoryRouter>
        <FolderTreeRowsProvider
          folders={[londonFolder, sidelines]}
          trees={moveTrees}
        >
          <ul>
            <FolderItem
              folder={londonFolder}
              folders={[londonFolder, sidelines]}
              moveTrees={moveTrees}
              refetch={() => Promise.resolve()}
            />
          </ul>
        </FolderTreeRowsProvider>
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
  expect(screen.queryByText('Jobava')).not.toBeInTheDocument();
  expect(screen.queryByText('Sidelines')).not.toBeInTheDocument();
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

it('keeps rows until the closing transition finishes', async () => {
  // Given an open folder with a transition still running
  const row = renderFolder([jobava]);
  fireEvent.click(row);
  const reveal = screen.getByText('Jobava').closest<HTMLElement>('.reveal')!;
  let finish!: () => void;
  const finished = new Promise<void>((resolve) => {
    finish = resolve;
  });
  // as-reason: jsdom has no CSS transitions. Only the finished promise is read.
  reveal.getAnimations = () => [{ finished } as unknown as Animation];

  // When the folder closes
  fireEvent.click(row);

  // Then its rows remain for the animation and unmount afterwards
  expect(screen.getByText('Jobava')).toBeInTheDocument();
  await act(async () => finish());
  expect(screen.queryByText('Jobava')).not.toBeInTheDocument();
  expect(screen.queryByText('Sidelines')).not.toBeInTheDocument();
});

it('removes closed rows but keeps a rename inside a subfolder', async () => {
  // Given a rename in an open subfolder
  const row = renderFolder([
    jobava,
    buildMoveTreeSummary({
      id: 'd7e8',
      folder_id: 'b2c3',
      name: 'Gambit',
    }),
  ]);
  fireEvent.click(row);
  fireEvent.click(screen.getByRole('button', { name: 'Sidelines' }));
  pickFromRowMenu('Gambit', 'Rename');
  fireEvent.change(screen.getByLabelText('Move tree name'), {
    target: { value: 'Side' },
  });

  // When the parent closes
  fireEvent.click(row);

  // Then unrelated rows unmount and the draft survives reopening
  await waitFor(() =>
    expect(screen.queryByText('Jobava')).not.toBeInTheDocument(),
  );
  fireEvent.click(row);
  expect(screen.getByRole('textbox', { name: 'Move tree name' })).toHaveValue(
    'Side',
  );
});

it('lists its subfolders before its move trees, each opening in place', () => {
  // Given an open folder with a subfolder that holds a move tree
  const gambit = buildMoveTreeSummary({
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

  // When the empty subfolder opens
  fireEvent.click(renderFolder([]));
  expect(screen.queryByText('Empty folder')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Sidelines' }));

  // Then only the subfolder says it is empty
  expect(screen.getAllByText('Empty folder')).toHaveLength(1);
});

it('names a new folder inside the folder', () => {
  // Given a collapsed folder
  const row = renderFolder([]);
  const opener = screen.getByRole('button', { name: 'New folder in London' });

  // When the button is pressed
  fireEvent.click(opener);

  // Then the folder opens on the naming row, ready to type
  expect(row).toHaveAttribute('aria-expanded', 'true');
  expect(opener).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('textbox', { name: 'Folder name' })).toHaveFocus();

  // When Escape is pressed
  fireEvent.keyDown(screen.getByLabelText('Folder name'), { key: 'Escape' });

  // Then the row closes, with focus back on the button and the folder open
  expect(screen.queryByLabelText('Folder name')).not.toBeInTheDocument();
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

it.each([
  { label: 'Rename', opened: () => screen.queryByLabelText('Folder name') },
  {
    label: 'Delete',
    opened: () => screen.queryByRole('group', { name: 'Delete London?' }),
  },
])('swaps its row for $label, and back on Escape', ({ label, opened }) => {
  // Given a folder whose New folder row was opened and closed
  renderFolder([jobava]);
  const newFolder = screen.getByRole('button', {
    name: 'New folder in London',
  });
  fireEvent.click(newFolder);
  fireEvent.click(newFolder);

  // When the action is picked from its menu
  pickFromRowMenu('London', label);

  // Then it takes the row's place
  expect(opened()).toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: 'London' }),
  ).not.toBeInTheDocument();

  // When Escape is pressed
  fireEvent.keyDown(document.activeElement!, { key: 'Escape' });

  // Then the row is back, with focus on the menu's button
  expect(opened()).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'London' })).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: 'More actions for London' }),
  ).toHaveFocus();
});

it('warns what deleting it would take with it', () => {
  // Given a folder with a subfolder and a move tree
  renderFolder([jobava]);

  // When Delete is picked
  pickFromRowMenu('London', 'Delete');

  // Then both are counted
  expect(
    screen.getByRole('group', { name: 'Delete London?' }),
  ).toHaveTextContent(
    'Delete London and the 1 subfolder and 1 move tree inside? This can’t be undone.',
  );
});

it('focuses a create button again after an earlier rename', () => {
  // Given a folder whose rename was cancelled
  renderFolder([]);
  pickFromRowMenu('London', 'Rename');
  fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
  const newFolder = screen.getByRole('button', {
    name: 'New folder in London',
  });
  fireEvent.click(newFolder);

  // When its New folder row is closed
  fireEvent.keyDown(screen.getByLabelText('Folder name'), { key: 'Escape' });

  // Then the focus goes to New folder, not the menu
  expect(newFolder).toHaveFocus();
});

it('focuses a create button when its row outlasts a rename', () => {
  // Given a New folder row left open during a cancelled rename
  renderFolder([]);
  const newFolderButton = () =>
    screen.getByRole('button', { name: 'New folder in London' });
  fireEvent.click(newFolderButton());
  pickFromRowMenu('London', 'Rename');
  fireEvent.keyDown(screen.getByDisplayValue('London'), { key: 'Escape' });

  // When the New folder row is closed
  const newFolderInput = screen.getByLabelText('Folder name');
  newFolderInput.focus();
  fireEvent.keyDown(newFolderInput, { key: 'Escape' });

  // Then the focus goes to New folder
  expect(newFolderButton()).toHaveFocus();
});

it('keeps a half-typed name when New folder is picked again', () => {
  // Given a half-typed name in a row opened from the menu
  renderFolder([]);
  pickFromRowMenu('London', 'New folder');
  fireEvent.change(screen.getByLabelText('Folder name'), {
    target: { value: 'Side' },
  });
  screen.getByRole('button', { name: 'London' }).focus();

  // When the same item is picked again
  pickFromRowMenu('London', 'New folder');

  // Then the name is still there, ready to type
  expect(screen.getByLabelText('Folder name')).toHaveValue('Side');
  expect(screen.getByLabelText('Folder name')).toHaveFocus();
});

function renderFolderDuring(dragState: Pick<TreeDragState, 'drag' | 'drop'>) {
  render(
    <TreeDragContext value={{ ...dragState, handleProps: () => ({}) }}>
      <FolderTreeRowsProvider folders={[]} trees={[]}>
        <ul>
          <FolderItem
            folder={londonFolder}
            folders={[londonFolder, sidelines]}
            moveTrees={[]}
            refetch={() => Promise.resolve()}
          />
        </ul>
      </FolderTreeRowsProvider>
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

it.each(['New move tree', 'New folder'])(
  'opens the modal when %s is picked from its menu on a small screen',
  (item) => {
    // Given a folder on a small screen
    setSmallScreen(true);
    renderFolder([]);

    // When something new is picked from its menu
    pickFromRowMenu('London', item);

    // Then the modal opens, and Cancel closes it
    expect(screen.getByRole('dialog', { name: item })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  },
);
