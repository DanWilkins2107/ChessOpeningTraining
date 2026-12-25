import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { withQueryClient } from '../../../../../../../../../../tests-shared/withQueryClient';
import {
  bookReply,
  stubLichessBook,
} from '../../../../../../../../tests-shared/lichessBook';
import { BookPanel } from './BookPanel';

afterEach(() => {
  vi.restoreAllMocks();
});

const startBook = bookReply(
  ['e4', 1_500_000, 300_000, 1_200_000],
  ['d4', 500_000, 100_000, 400_000],
);

const renderPanel = (onPlay: (san: string) => void = () => {}) =>
  render(withQueryClient(<BookPanel line={[]} onPlay={onPlay} />));

const cellsOf = (name: string) =>
  within(screen.getByRole('row', { name: new RegExp(`^${name} `) }))
    .getAllByRole('cell')
    .map((cell) => cell.textContent);

it('lists each move with its games and share of the position', async () => {
  stubLichessBook(() => startBook);
  renderPanel();

  await screen.findByRole('button', { name: 'Play e4' });

  expect(cellsOf('e4').slice(0, 3)).toEqual(['e4', '3m', '75%']);
  expect(cellsOf('d4').slice(0, 3)).toEqual(['d4', '1m', '25%']);
});

it('plays a move once when its button is clicked', async () => {
  stubLichessBook(() => startBook);
  const onPlay = vi.fn();
  renderPanel(onPlay);

  fireEvent.click(await screen.findByRole('button', { name: 'Play d4' }));

  expect(onPlay.mock.calls).toEqual([['d4']]);
});

it('shows placeholder rows until the moves arrive', async () => {
  // Given a book that has yet to answer
  let answer: ((response: Response) => void) | undefined;
  stubLichessBook(() => () => new Promise((resolve) => (answer = resolve)));
  renderPanel();
  await vi.waitFor(() => expect(answer).toBeDefined());
  expect(
    screen.getByRole('status', { name: 'Loading book moves' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('No book moves')).not.toBeInTheDocument();

  // When it answers
  await act(async () => answer?.(startBook()));

  // Then the moves replace the placeholder
  expect(
    await screen.findByRole('button', { name: 'Play e4' }),
  ).toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('says so when the position is not in the book', async () => {
  stubLichessBook(() => bookReply());
  renderPanel();

  expect(await screen.findByText('No book moves')).toBeInTheDocument();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
});

it('shows an error when the book cannot be loaded', async () => {
  stubLichessBook(() => () => new Response(null, { status: 429 }));
  renderPanel();

  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load book moves, try again",
  );
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
});
