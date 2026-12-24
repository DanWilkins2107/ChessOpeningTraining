import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { TestLine } from './elements/TestLine/TestLine';
import { STUB_LINES } from './elements/stubLines/stubLines.constants';
import { DailyTestPage } from './page';

beforeEach(async () => {
  vi.useFakeTimers();
  await act(async () => {
    render(<DailyTestPage />, { wrapper: MemoryRouter });
  });
});

afterEach(() => {
  vi.useRealTimers();
});

const testSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`) });

const playSquares = (from: string, to: string) => {
  fireEvent.click(testSquare(from));
  fireEvent.click(testSquare(to));
};

const skipButton = () => screen.getByRole('button', { name: 'Skip move' });

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

const skipLine = ({ moves, startPly }: TestLine) => {
  for (let ply = startPly; ply < moves.length; ply += 2) {
    fireEvent.click(skipButton());
    wait(1500);
  }
};

it('opens on the first line, asking for its first move', () => {
  expect(screen.getByText('Line 1 of 10')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'White to move' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Scotch Game')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'Play the move from your repertoire.',
  );
});

it('plays the reply after the right move', () => {
  // Given the first line, 1. e4 e5

  // When e4 is played
  playSquares('e2', 'e4');

  // Then it is marked correct, and the board waits for the reply
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  expect(skipButton()).toHaveAttribute('aria-disabled', 'true');

  // And the reply comes, asking for the next move
  wait(600);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Play the move from your repertoire.',
  );
  expect(skipButton()).toHaveAttribute('aria-disabled', 'false');
});

it('asks again after a wrong move, leaving the board as it was', () => {
  // Given the first line, which starts 1. e4

  // When d4 is played
  playSquares('d2', 'd4');

  // Then it is refused, and the pawn is still on d2
  expect(screen.getByRole('status')).toHaveTextContent(
    "d4 isn't in your repertoire here. Try again.",
  );
  expect(testSquare('d2')).toHaveAccessibleName('d2, white pawn');

  // And the right move is still accepted
  playSquares('e2', 'e4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});

it('shows a skipped move for long enough to read it', () => {
  // Given the first line, 1. e4 e5

  // When e4 is skipped
  fireEvent.click(skipButton());

  // Then it is played and named, until the reply a moment later
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  wait(1499);
  expect(screen.getByRole('status')).toHaveTextContent('The move was e4');
  wait(1);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});

it('ignores moves and skips until the reply has come', () => {
  // Given the first line, 1. e4 e5, with e4 just played
  playSquares('e2', 'e4');

  // When a move is tried for Black, and Skip is clicked
  playSquares('d7', 'd5');
  fireEvent.click(skipButton());

  // Then neither does anything
  expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');

  // And the reply comes as usual
  wait(600);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});

it('keeps focus on the square through the reply', () => {
  // Given focus on e4
  act(() => testSquare('e4').focus());

  // When e4 is played
  playSquares('e2', 'e4');

  // Then e4 can still hold focus while the reply is on its way
  expect(testSquare('e4')).toHaveFocus();
  expect(testSquare('e4')).toHaveAttribute('tabindex', '0');

  // And after it
  wait(600);
  expect(testSquare('e4')).toHaveFocus();
});

it('keeps focus on the square when the next line flips the board', () => {
  // Given focus on e4, in a line played as White
  act(() => testSquare('e4').focus());

  // When the line ends, and the next is played as Black
  skipLine(STUB_LINES[0]);

  // Then focus is still on e4
  expect(screen.getByText('Line 2 of 10')).toBeInTheDocument();
  expect(testSquare('e4')).toHaveFocus();
});

it('keeps focus on Skip after a skip', () => {
  // Given focus on Skip
  act(() => skipButton().focus());

  // When it is clicked
  fireEvent.click(skipButton());

  // Then it can still hold focus while the reply is on its way
  expect(skipButton()).toHaveFocus();
  expect(skipButton()).toBeEnabled();
});

it('goes on to the next line, from the side it is played from', () => {
  // Given the first line

  // When it is played through
  skipLine(STUB_LINES[0]);

  // Then the second opens after 1. e4, with Black at the bottom
  expect(screen.getByText('Line 2 of 10')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Black to move' }),
  ).toBeInTheDocument();
  expect(screen.getAllByRole('listitem').map((row) => row.textContent)).toEqual(
    ['1.e4?'],
  );
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
});

it('ends after the last line, with its position still on the board', () => {
  // Given the test

  // When every line is played through
  STUB_LINES.forEach(skipLine);

  // Then the test is done, with a way back to the repertoire
  expect(screen.getByText('10 of 10 done')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Test done' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'Back to repertoire' }),
  ).toHaveAttribute('href', '/repertoire');
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');
});
