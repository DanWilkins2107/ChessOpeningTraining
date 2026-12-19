import { screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Board } from '../../../../elements/Board/Board';
import { renderMoveTreeDetails } from '../../tests-shared/moveTreeDetails';

// mock-reason: hints only show on a board that takes moves, which this one
// doesn't, so the call is the only place the setting can be seen. The spy still
// renders the real Board.
vi.mock('../../../../elements/Board/Board', async (importOriginal) => {
  const original =
    await importOriginal<typeof import('../../../../elements/Board/Board')>();
  return { Board: vi.fn(original.Board) };
});

const board = () => screen.findByRole('grid', { name: 'Chess board' });

const cornerSquares = async () => {
  const rows = within(await board()).getAllByRole('row');
  const firstCell = (row: HTMLElement) =>
    within(row).getAllByRole('gridcell')[0]!.getAttribute('aria-label');
  return [firstCell(rows[0]!), firstCell(rows.at(-1)!)];
};

it('heads the panel with the move tree name', async () => {
  renderMoveTreeDetails({ name: 'Main line', side: 'white' });

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Main line' }),
  ).toBeInTheDocument();
});

it('shows the Moves, Engine and Book tabs under the name', async () => {
  renderMoveTreeDetails({ name: 'Main line', side: 'white' });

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
    renderMoveTreeDetails({ name: 'Main line', side });

    expect(await cornerSquares()).toEqual(corners);
  },
);

it('takes no moves on the board', async () => {
  renderMoveTreeDetails({ name: 'Main line', side: 'white' });

  expect((await board()).closest('.board')).not.toHaveClass(
    'board-interactive',
  );
});

it('keeps the pieces still', async () => {
  renderMoveTreeDetails({ name: 'Main line', side: 'white' });

  const pieces = (await board())
    .closest('.board')!
    .querySelectorAll('.board-piece');
  expect(pieces).toHaveLength(32);
  for (const piece of pieces) expect(piece).toHaveClass('board-piece-still');
});

it('turns move hints off', async () => {
  renderMoveTreeDetails({ name: 'Main line', side: 'white' });
  await board();

  expect(Board).toHaveBeenLastCalledWith(
    expect.objectContaining({ showMoveHints: false }),
    undefined,
  );
});
