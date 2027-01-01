import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { pickRadio } from '../../../../../../../../../../../../tests-shared/pickRadio';
import { playSquares } from '../../../../../../../../../../../../tests-shared/playBoard';
import { EditStartPositionDialog } from './EditStartPositionDialog';

const SAVED_FEN = '4k3/8/8/8/8/8/8/R3K3 w Q - 0 1';

function openDialog(startFen: string | null = null) {
  const onClose = vi.fn();
  render(
    <EditStartPositionDialog
      name="Italian"
      side="black"
      startFen={startFen}
      onClose={onClose}
    />,
  );
  return onClose;
}

const stepButton = (name: string) => screen.getByRole('button', { name });
const updateButton = () => stepButton('Update start position');
const typeFen = (value: string) =>
  fireEvent.change(screen.getByLabelText('FEN'), { target: { value } });
const reviewTitle = () =>
  screen.queryByRole('heading', { name: 'These moves will be removed' });

it('waits for a change to a standard start, seen from the tree’s side', () => {
  openDialog();
  expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked();
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
  expect(updateButton()).toBeDisabled();

  // The same position, set up on the board
  pickRadio('Set up a position');
  expect(updateButton()).toBeDisabled();

  playSquares('e2', 'e4');
  expect(updateButton()).toBeEnabled();

  // The standard start again, with an en passant its pieces rule out
  pickRadio('Use a FEN');
  typeFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq e6 0 1');
  expect(updateButton()).toBeDisabled();
});

it('can go back to the standard start', () => {
  // Given a tree with its own start, shown ready to edit
  openDialog(SAVED_FEN);
  expect(
    screen.getByRole('radio', { name: 'Set up a position' }),
  ).toBeChecked();
  expect(
    screen.getByRole('gridcell', { name: 'a1, white rook' }),
  ).toBeInTheDocument();
  expect(updateButton()).toBeDisabled();
  pickRadio('Use a FEN');
  expect(screen.getByLabelText('FEN')).toHaveValue(SAVED_FEN);
  expect(updateButton()).toBeDisabled();

  // When Standard is picked and the start updated
  pickRadio('Standard');
  fireEvent.click(updateButton());

  // Then the moves to remove are shown beside the standard board
  expect(reviewTitle()).toBeInTheDocument();
  expect(
    screen.getByRole('gridcell', { name: 'e2, white pawn' }),
  ).toBeInTheDocument();
});

it('closes only once the removal is confirmed, and can go back first', () => {
  const onClose = openDialog();
  pickRadio('Use a FEN');
  typeFen(SAVED_FEN);
  fireEvent.click(updateButton());
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(stepButton('Back')).toHaveFocus();

  // Back keeps what was typed
  fireEvent.click(stepButton('Back'));
  expect(reviewTitle()).not.toBeInTheDocument();
  expect(screen.getByLabelText('FEN')).toHaveValue(SAVED_FEN);
  expect(updateButton()).toHaveFocus();
  expect(onClose).not.toHaveBeenCalled();

  fireEvent.click(updateButton());
  fireEvent.click(stepButton('Remove and save'));
  expect(onClose).toHaveBeenCalledOnce();
});

it('closes on Cancel', () => {
  const onClose = openDialog();
  fireEvent.click(stepButton('Cancel'));
  expect(onClose).toHaveBeenCalledOnce();
});

it('explains a FEN it can’t use, and focuses it', () => {
  openDialog();
  pickRadio('Use a FEN');
  fireEvent.click(updateButton());
  expect(screen.getByLabelText('FEN')).toHaveFocus();
  expect(screen.getByLabelText('FEN')).toHaveAccessibleDescription(
    'Please enter a valid FEN.',
  );
  expect(reviewTitle()).not.toBeInTheDocument();
});

it('explains a position it can’t use', () => {
  openDialog();
  pickRadio('Set up a position');
  fireEvent.click(stepButton('Clear board'));
  fireEvent.click(updateButton());
  expect(screen.getByRole('alert')).toHaveTextContent('White needs one king.');
  expect(reviewTitle()).not.toBeInTheDocument();
});
