import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { BookMove } from '../BookMove/BookMove';
import { BookPanel } from './BookPanel';

const moves: BookMove[] = [
  { san: 'e4', white: 1_500_000, draws: 300_000, black: 1_200_000 },
  { san: 'd4', white: 500_000, draws: 100_000, black: 400_000 },
];

const cellsOf = (name: string) =>
  within(screen.getByRole('row', { name: new RegExp(`^${name} `) }))
    .getAllByRole('cell')
    .map((cell) => cell.textContent);

it('lists each move with its games and share of the position', () => {
  render(<BookPanel moves={moves} onPlay={() => {}} />);

  expect(cellsOf('e4').slice(0, 3)).toEqual(['e4', '3m', '75%']);
  expect(cellsOf('d4').slice(0, 3)).toEqual(['d4', '1m', '25%']);
});

it('shows how the games of each move ended', () => {
  render(<BookPanel moves={moves} onPlay={() => {}} />);

  expect(
    screen.getAllByRole('img', { name: 'White 50%, draw 10%, black 40%' }),
  ).toHaveLength(2);
});

it('plays a move once when its button is clicked', () => {
  const onPlay = vi.fn();
  render(<BookPanel moves={moves} onPlay={onPlay} />);

  fireEvent.click(screen.getByRole('button', { name: 'Play d4' }));

  expect(onPlay.mock.calls).toEqual([['d4']]);
});

it('plays a move when its row is clicked', () => {
  const onPlay = vi.fn();
  render(<BookPanel moves={moves} onPlay={onPlay} />);

  fireEvent.click(screen.getByText('75%'));

  expect(onPlay.mock.calls).toEqual([['e4']]);
});

it('says so when the position is not in the book', () => {
  render(<BookPanel moves={[]} onPlay={() => {}} />);

  expect(screen.getByText('No book moves')).toBeInTheDocument();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
});
