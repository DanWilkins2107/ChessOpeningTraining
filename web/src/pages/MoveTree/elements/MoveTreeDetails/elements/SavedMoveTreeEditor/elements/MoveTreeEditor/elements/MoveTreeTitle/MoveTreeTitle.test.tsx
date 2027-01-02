import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import { pickFromRowMenu } from '../../../../../../../../../../tests-shared/pickFromRowMenu';
import { withDataRouter } from '../../../../../../../../tests-shared/withDataRouter';
import { MoveTreeTitle } from './MoveTreeTitle';

const titleMenu = () =>
  screen.getByRole('button', { name: 'More actions for Italian' });

function openStartPosition() {
  pickFromRowMenu('Italian', 'More settings');
  fireEvent.click(screen.getByRole('button', { name: 'Edit start position' }));
}

function renderTitle() {
  const { element } = withDataRouter(
    <MoveTreeTitle
      id="e5f6"
      name="Italian"
      side="white"
      startFen={null}
      canEditStartPosition
      stopCountingAsUnsaved={() => {}}
      refetch={() => Promise.resolve()}
    />,
  );
  render(withQueryClient(element));
}

it('swaps the title for a rename form, and back on cancel', () => {
  renderTitle();
  expect(titleMenu()).not.toHaveFocus();

  // When Rename is selected
  pickFromRowMenu('Italian', 'Rename');

  // Then the name is edited in its place
  expect(screen.getByLabelText('Move tree name')).toHaveValue('Italian');
  expect(screen.queryByRole('heading')).not.toBeInTheDocument();

  // And cancelling brings the title back, with the menu button focused
  fireEvent.click(screen.getByRole('button', { name: 'Cancel rename' }));
  expect(screen.getByRole('heading', { name: 'Italian' })).toBeInTheDocument();
  expect(titleMenu()).toHaveFocus();
});

it('keeps the tree open when deletion is cancelled', () => {
  renderTitle();
  pickFromRowMenu('Italian', 'Delete');
  expect(
    screen.getByRole('group', { name: 'Delete Italian?' }),
  ).toBeInTheDocument();
  const cancel = screen.getByRole('button', { name: 'Cancel' });
  expect(cancel).toHaveFocus();
  fireEvent.click(cancel);
  expect(screen.getByRole('heading', { name: 'Italian' })).toBeInTheDocument();
  expect(titleMenu()).toHaveFocus();
});

it('edits the start position over the title, and refocuses the menu', () => {
  renderTitle();
  openStartPosition();
  expect(
    screen.getByRole('dialog', { name: 'Edit start position' }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(titleMenu()).toHaveFocus();
});

it('refocuses the menu after the settings, then the start position, close', () => {
  renderTitle();

  // Given the settings were opened and closed first
  pickFromRowMenu('Italian', 'More settings');
  fireEvent.click(screen.getByRole('button', { name: 'Done' }));

  // When the start position edit is opened and cancelled
  openStartPosition();
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

  // Then the menu button has the focus again
  expect(titleMenu()).toHaveFocus();
});
