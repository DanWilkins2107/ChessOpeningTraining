import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../tests-shared/withQueryClient';
import { buildRepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { MoveTreeItem } from './MoveTreeItem';

it("links to the move tree's page, with a pawn for its side", () => {
  // Given a black move tree
  const moveTree = buildRepertoireMoveTree({
    id: 'e5f6',
    name: 'Sicilian',
    side: 'black',
  });

  // When its row renders
  render(
    <ul>
      <MoveTreeItem moveTree={moveTree} refetch={() => Promise.resolve()} />
    </ul>,
    { wrapper: MemoryRouter },
  );

  // Then the row links to the tree and shows the black pawn
  expect(screen.getByRole('link', { name: /Sicilian/ })).toHaveAttribute(
    'href',
    '/tree/e5f6',
  );
  expect(screen.getByRole('img', { name: 'black pawn' })).toBeInTheDocument();
});

it('swaps the row for a rename form, and back on cancel', () => {
  // Given a move tree's row
  render(
    withQueryClient(
      <ul>
        <MoveTreeItem
          moveTree={buildRepertoireMoveTree({ name: 'Sicilian' })}
          refetch={() => Promise.resolve()}
        />
      </ul>,
    ),
    { wrapper: MemoryRouter },
  );
  const rowPencil = () =>
    screen.getByRole('button', { name: 'Rename Sicilian' });
  expect(rowPencil()).not.toHaveFocus();

  // When its pencil is clicked
  fireEvent.click(rowPencil());

  // Then the name is edited in its place
  expect(screen.getByLabelText('Move tree name')).toHaveValue('Sicilian');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();

  // And cancelling brings the row back, with the pencil focused
  fireEvent.click(screen.getByRole('button', { name: 'Cancel rename' }));
  expect(screen.getByRole('link', { name: /Sicilian/ })).toBeInTheDocument();
  expect(rowPencil()).toHaveFocus();
});
