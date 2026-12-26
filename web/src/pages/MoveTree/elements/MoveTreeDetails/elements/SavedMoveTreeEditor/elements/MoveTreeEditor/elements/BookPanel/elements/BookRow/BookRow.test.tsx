import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { BookMove } from '../../shared/BookMove/BookMove';
import { BookRow } from './BookRow';

const bookE4: BookMove = {
  san: 'e4',
  white: 1_500_000,
  draws: 300_000,
  black: 1_200_000,
};

const renderRow = () => {
  const onPlay = vi.fn();
  render(
    <table>
      <tbody>
        <BookRow move={bookE4} totalGames={4_000_000} onPlay={onPlay} />
      </tbody>
    </table>,
  );
  return onPlay;
};

it('shows the move, its games, its share and how they ended', () => {
  renderRow();

  const cells = screen.getAllByRole('cell').map((cell) => cell.textContent);
  expect(cells.slice(0, 3)).toEqual(['e4', '3m', '75%']);
  expect(
    screen.getByRole('img', { name: 'White 50%, draw 10%, black 40%' }),
  ).toBeInTheDocument();
});

it('plays the move once when its button is clicked', () => {
  const onPlay = renderRow();

  fireEvent.click(screen.getByRole('button', { name: 'Play e4' }));

  expect(onPlay.mock.calls).toEqual([['e4']]);
});

it('plays the move when the row is clicked', () => {
  const onPlay = renderRow();

  fireEvent.click(screen.getByText('75%'));

  expect(onPlay.mock.calls).toEqual([['e4']]);
});

it('moves focus to its tab panel without scrolling', () => {
  // mock-reason: jsdom doesn't lay pages out, so the call is all there is to see.
  const focus = vi.spyOn(HTMLElement.prototype, 'focus');

  // Given a row in a tab panel
  render(
    <div role="tabpanel" tabIndex={0}>
      <table>
        <tbody>
          <BookRow move={bookE4} totalGames={4_000_000} onPlay={() => {}} />
        </tbody>
      </table>
    </div>,
  );

  // When its move is played
  fireEvent.click(screen.getByRole('button', { name: 'Play e4' }));

  // Then the panel is focused where it is
  expect(focus).toHaveBeenCalledExactlyOnceWith({ preventScroll: true });
  expect(screen.getByRole('tabpanel')).toHaveFocus();
});
