import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BLACK_FIRST_FEN } from '../../../../tests-shared/blackFirstPosition';
import { renderMoveTreeDetails } from '../../tests-shared/moveTreeDetails';

const board = () => screen.findByRole('grid', { name: 'Chess board' });

const cornerSquares = async () => {
  const rows = within(await board()).getAllByRole('row');
  const firstCell = (row: HTMLElement) =>
    within(row).getAllByRole('gridcell')[0]!.getAttribute('aria-label');
  return [firstCell(rows[0]!), firstCell(rows.at(-1)!)];
};

it('titles the board with the move tree name', async () => {
  await renderMoveTreeDetails({ name: 'Main line', side: 'white' });

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Main line' }),
  ).toBeInTheDocument();
});

it('shows the Moves, Engine and Book tabs under the name', async () => {
  await renderMoveTreeDetails({ name: 'Main line', side: 'white' });

  expect(
    await screen.findByRole('tablist', { name: 'Move tree panel' }),
  ).toBeInTheDocument();
});

it.each([
  ['white', ['a8, black rook', 'a1, white rook']],
  ['black', ['h1, white rook', 'h8, black rook']],
] as const)(
  'shows the start position from the %s side',
  async (side, corners) => {
    await renderMoveTreeDetails({ name: 'Main line', side });

    expect(await cornerSquares()).toEqual(corners);
  },
);

it('takes moves on the board', async () => {
  await renderMoveTreeDetails({ name: 'Main line', side: 'white' });

  expect((await board()).closest('.board')).toHaveClass('board-interactive');
});

it('starts from the start FEN when the move tree has one', async () => {
  await renderMoveTreeDetails({
    name: 'Italian',
    side: 'white',
    start_fen: BLACK_FIRST_FEN,
  });

  expect(
    within(await board()).getByRole('gridcell', { name: 'c4, white bishop' }),
  ).toBeInTheDocument();
});
