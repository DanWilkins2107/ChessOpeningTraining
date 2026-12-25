import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { MoveTreeTitle } from './MoveTreeTitle';

const titlePencil = () =>
  screen.getByRole('button', { name: 'Rename Italian' });

it('swaps the title for a rename form, and back on cancel', () => {
  // Given a title
  render(
    withQueryClient(
      <MoveTreeTitle
        id="e5f6"
        name="Italian"
        refetch={() => Promise.resolve()}
      />,
    ),
  );
  expect(titlePencil()).not.toHaveFocus();

  // When its pencil is clicked
  fireEvent.click(titlePencil());

  // Then the name is edited in its place
  expect(screen.getByLabelText('Move tree name')).toHaveValue('Italian');
  expect(screen.queryByRole('heading')).not.toBeInTheDocument();

  // And cancelling brings the title back, with the pencil focused
  fireEvent.click(screen.getByRole('button', { name: 'Cancel rename' }));
  expect(screen.getByRole('heading', { name: 'Italian' })).toBeInTheDocument();
  expect(titlePencil()).toHaveFocus();
});
