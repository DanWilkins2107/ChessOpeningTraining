import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { pickFromRowMenu } from '../../tests-shared/pickFromRowMenu';
import { MoveTreeMenu } from './MoveTreeMenu';

const TRAIN_YOURS = 'Train your moves';
const TRAIN_OPPONENTS = "Train opponent's moves";

const renderMenu = () =>
  render(
    <MoveTreeMenu name="Italian" editJustClosed={false} startEdit={() => {}} />,
  );

const openSettings = () => pickFromRowMenu('Italian', 'More settings');
const pressDone = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Done' }));
const trainingSwitch = (name: string) => screen.getByRole('switch', { name });

it('trains both sides until told otherwise', () => {
  // Given a move tree's menu
  renderMenu();

  // When its settings open
  openSettings();

  // Then they name the tree, with both switches on
  expect(
    screen.getByRole('dialog', { name: 'More settings for Italian' }),
  ).toBeInTheDocument();
  expect(trainingSwitch(TRAIN_YOURS)).toBeChecked();
  expect(trainingSwitch(TRAIN_OPPONENTS)).toBeChecked();
});

it.each([
  { flipped: TRAIN_YOURS, other: TRAIN_OPPONENTS },
  { flipped: TRAIN_OPPONENTS, other: TRAIN_YOURS },
])('keeps "$flipped" off after closing', ({ flipped, other }) => {
  // Given a switch turned off in the settings
  renderMenu();
  openSettings();
  fireEvent.click(trainingSwitch(flipped));

  // When they're closed and reopened
  pressDone();
  openSettings();

  // Then only that switch is off
  expect(trainingSwitch(flipped)).not.toBeChecked();
  expect(trainingSwitch(other)).toBeChecked();
});

it('gives the focus back to its button each time the settings close', () => {
  renderMenu();
  const menuButton = screen.getByRole('button', {
    name: 'More actions for Italian',
  });

  for (let time = 0; time < 2; time++) {
    // When the settings open, then close
    openSettings();
    expect(screen.getByRole('dialog')).toContainElement(
      // as-reason: the dialog focuses its first switch on opening.
      document.activeElement as HTMLElement,
    );
    pressDone();

    // Then the menu's button has the focus
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(menuButton).toHaveFocus();
  }
});

it('offers to edit the start position only where that is allowed', () => {
  const startEdit = vi.fn();
  const menu = (canEditStartPosition?: boolean) => (
    <MoveTreeMenu
      name="Italian"
      editJustClosed={false}
      canEditStartPosition={canEditStartPosition}
      startEdit={startEdit}
    />
  );

  // Given a menu that isn't told it's allowed
  const { rerender } = render(menu());
  openSettings();
  expect(screen.queryByText('Edit start position')).not.toBeInTheDocument();

  // When it is allowed, and picked
  rerender(menu(true));
  fireEvent.click(screen.getByRole('button', { name: 'Edit start position' }));

  // Then that edit starts, in place of the settings
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(startEdit).toHaveBeenLastCalledWith('start_position');
});
