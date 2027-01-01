import { FolderTreeRowsProvider } from '../../elements/FolderTreeRowsProvider/FolderTreeRowsProvider';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { buildMoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { pickFromRowMenu } from '../../../../../../../../tests-shared/pickFromRowMenu';
import { MoveTreeItem } from './MoveTreeItem';

it("links to the move tree's page, with a pawn for its side", () => {
  // Given a black move tree
  const moveTree = buildMoveTreeSummary({
    id: 'e5f6',
    name: 'Sicilian',
    side: 'black',
  });

  // When its row renders
  render(
    <FolderTreeRowsProvider folders={[]} trees={[]}>
      <ul>
        <MoveTreeItem moveTree={moveTree} refetch={() => Promise.resolve()} />
      </ul>
    </FolderTreeRowsProvider>,
    { wrapper: MemoryRouter },
  );

  // Then the row links to the tree and shows the black pawn
  expect(screen.getByRole('link', { name: /Sicilian/ })).toHaveAttribute(
    'href',
    '/tree/e5f6',
  );
  expect(screen.getByRole('img', { name: 'black pawn' })).toBeInTheDocument();
});

it.each([
  { label: 'Rename', opened: () => screen.queryByLabelText('Move tree name') },
  {
    label: 'Delete',
    opened: () => screen.queryByRole('group', { name: 'Delete Sicilian?' }),
  },
])('swaps its row for $label, and back on Escape', ({ label, opened }) => {
  // Given a move tree's row
  render(
    withQueryClient(
      <FolderTreeRowsProvider folders={[]} trees={[]}>
        <ul>
          <MoveTreeItem
            moveTree={buildMoveTreeSummary({ name: 'Sicilian' })}
            refetch={() => Promise.resolve()}
          />
        </ul>
      </FolderTreeRowsProvider>,
    ),
    { wrapper: MemoryRouter },
  );
  const rowMenu = () =>
    screen.getByRole('button', { name: 'More actions for Sicilian' });
  expect(rowMenu()).not.toHaveFocus();

  // When the action is picked from its menu
  pickFromRowMenu('Sicilian', label);

  // Then it takes the row's place
  expect(opened()).toBeInTheDocument();
  expect(screen.queryByRole('link')).not.toBeInTheDocument();

  // When Escape is pressed
  fireEvent.keyDown(document.activeElement!, { key: 'Escape' });

  // Then the row is back, with focus on the menu's button
  expect(opened()).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Sicilian/ })).toBeInTheDocument();
  expect(rowMenu()).toHaveFocus();
});
