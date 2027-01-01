import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { MOVE_TREES_ROUTE_PATH } from '../move-trees/router.constants';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../tests-shared/buildUser';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { playSquares, testSquare, wait } from '../../tests-shared/playBoard';
import { isSplit } from '../../shared/isSplit/isSplit';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { STUB_LINES } from './shared/stubLines/stubLines.constants';
import { DailyTestPage } from './page';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';

beforeEach(async () => {
  vi.useFakeTimers();
  await act(async () => {
    render(withLoadedSettings(<DailyTestPage />), { wrapper: MemoryRouter });
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const giveUpButton = () => screen.getByRole('button', { name: 'Give up' });

const giveUpLine = (line: ExercisePlay) => {
  // Looked up once, as finding it by role is slow beside a whole board.
  const button = giveUpButton();
  const questions = isSplit(line) ? 1 : line.toPlay.length;
  for (let i = 0; i < questions; i++) {
    fireEvent.click(button);
    wait(1500);
  }
};

const moveStates = (list: HTMLElement) =>
  [...list.children].map((move) => move.getAttribute('data-state'));

it('opens on the first line, asking for its first move', () => {
  expect(screen.getByText('Line 1 of 10')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Your move' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Play the line as White')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'Play the move from your move tree.',
  );
});

it('plays the reply after the right move', () => {
  // Given the first line, 1. e4 e5

  // When e4 is played
  playSquares('e2', 'e4');

  // Then it is marked correct, and the board waits for the reply
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  expect(giveUpButton()).toHaveAttribute('aria-disabled', 'true');

  // And the reply comes, asking for the next move
  wait(700);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Play the move from your move tree.',
  );
  expect(giveUpButton()).toHaveAttribute('aria-disabled', 'false');
});

it('takes the next move once the reply is on the board', () => {
  // Given the first line, 1. e4 e5 2. Nf3, played up to e5
  playSquares('e2', 'e4');
  wait(700);

  // When Nf3 is played
  playSquares('g1', 'f3');

  // Then it is marked correct
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');
});

it('asks again after a wrong move, leaving the board as it was', () => {
  // Given the first line, which starts 1. e4

  // When d4 is played
  playSquares('d2', 'd4');

  // Then it is refused, and the pawn is still on d2
  expect(screen.getByRole('status')).toHaveTextContent('Wrong move, try again');
  expect(testSquare('d2')).toHaveAccessibleName('d2, white pawn');

  // And the right move is still accepted
  playSquares('e2', 'e4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
});

it('shows a revealed move for long enough to read it', () => {
  // Given the first line, 1. e4 e5

  // When e4 is revealed
  fireEvent.click(giveUpButton());

  // Then it is played and named, until the reply a moment later
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  wait(1499);
  expect(screen.getByRole('status')).toHaveTextContent('The move was e4');
  wait(1);
  expect(testSquare('e5')).toHaveAccessibleName('e5, black pawn');
});

it('ignores moves and giving up until the reply has come', () => {
  // Given the first line, 1. e4 e5, with e4 just played
  playSquares('e2', 'e4');

  // When a move is tried for Black, and Give up is clicked
  playSquares('d7', 'd5');
  fireEvent.click(giveUpButton());

  // Then neither does anything
  expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');

  // And the reply comes as usual
  wait(700);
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
  wait(700);
  expect(testSquare('e4')).toHaveFocus();
});

it('keeps focus on the square when the next line flips the board', () => {
  // Given focus on e4, in a line played as White
  act(() => testSquare('e4').focus());

  // When the line ends, and the next is played as Black
  STUB_LINES.slice(0, 2).forEach(giveUpLine);

  // Then focus is still on e4
  expect(screen.getByText('Line 3 of 10')).toBeInTheDocument();
  expect(testSquare('e4')).toHaveFocus();
});

it('keeps focus on Give up after giving up a move', () => {
  // Given focus on Give up
  act(() => giveUpButton().focus());

  // When it is clicked
  fireEvent.click(giveUpButton());

  // Then it can still hold focus while the reply is on its way
  expect(giveUpButton()).toHaveFocus();
  expect(giveUpButton()).toBeEnabled();
});

it('rejects repeats and reveals only the remaining split replies', () => {
  giveUpLine(STUB_LINES[0]);
  expect(screen.getByText('Find 4 replies')).toBeInTheDocument();
  playSquares('c7', 'c5');
  wait(700);
  playSquares('c7', 'c5');
  expect(screen.getByRole('status')).toHaveTextContent(
    "You've already found c5",
  );
  const list = screen.getByRole('list', { name: 'Moves in this split' });
  expect(list).toHaveTextContent('c5???');
  fireEvent.click(giveUpButton());
  expect(list).toHaveTextContent('c5e5 missede6 missedc6 missed');
  expect(moveStates(list)).toEqual(['found', 'missed', 'missed', 'missed']);
  expect(screen.getByRole('status')).toHaveTextContent(
    'The moves were e5, e6, c6',
  );
  wait(1500);
  expect(screen.getByText('Play the line as Black')).toBeInTheDocument();
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
});

it('marks only the given-up reply as missed', () => {
  giveUpLine(STUB_LINES[0]);
  for (const to of ['e5', 'e6', 'c5']) {
    playSquares(to === 'c5' ? 'c7' : 'e7', to);
    wait(700);
  }

  fireEvent.click(giveUpButton());

  expect(screen.getByRole('status')).toHaveTextContent('The move was c6');
  const list = screen.getByRole('list', { name: 'Moves in this split' });
  expect(list).toHaveTextContent('e5e6c5c6 missed');
  expect(moveStates(list)).toEqual(['found', 'found', 'found', 'missed']);
});

it('marks the given-up moves of an own split as missed', () => {
  STUB_LINES.slice(0, 3).forEach(giveUpLine);
  playSquares('f1', 'c4');
  wait(700);

  fireEvent.click(giveUpButton());

  const list = screen.getByRole('list', { name: 'Moves in this split' });
  expect(list).toHaveTextContent('Bc4Bb5 missedd4 missed');
  expect(moveStates(list)).toEqual(['found', 'missed', 'missed']);
});

it('accepts own split moves in any order, then asks for the opponent move', () => {
  STUB_LINES.slice(0, 3).forEach(giveUpLine);
  expect(screen.getByText('Find your 3 moves')).toBeInTheDocument();
  playSquares('d2', 'd4');
  wait(700);
  playSquares('f1', 'c4');
  wait(700);
  playSquares('f1', 'b5');
  wait(700);
  expect(screen.getByText("Opponent's move")).toBeInTheDocument();
  expect(screen.getByText('What does White play here?')).toBeInTheDocument();
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );
  playSquares('c2', 'c4');
  expect(screen.getByRole('status')).toHaveTextContent('Correct');
  wait(700);
  expect(testSquare('c6')).toHaveAccessibleName('c6, black pawn');
});

it('ends after the last line, with its position still on the board', () => {
  // Given the test

  // When every line is played through
  STUB_LINES.forEach(giveUpLine);

  // Then the test is complete
  expect(screen.getByText('10 of 10 done')).toBeInTheDocument();
  expect(
    screen.getByRole('dialog', { name: 'Test complete' }),
  ).toBeInTheDocument();
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');

  // And the last move's feedback stays, rather than asking for another move
  expect(screen.getByRole('status')).toHaveTextContent('The move was');
});

it('follows the board settings', async () => {
  cleanup();
  await act(async () => {
    render(
      withLoadedSettings(<DailyTestPage />, {
        animate_pieces: false,
        show_move_hints: false,
      }),
      { wrapper: MemoryRouter },
    );
  });

  fireEvent.click(testSquare('g1'));

  expect(testSquare('g1')).toHaveClass('board-square-selected');
  expect(testSquare('f3')).not.toHaveClass('board-square-target');
  expect(document.querySelector('.board-piece')).toHaveClass(
    'board-piece-still',
  );
});

it('takes the player to their move trees to add moves', ({
  onTestFinished,
}) => {
  cleanup();
  const lines = STUB_LINES.splice(0);
  onTestFinished(() => {
    STUB_LINES.push(...lines);
  });
  render(
    withLoadedSettings(
      <MemoryRouter initialEntries={['/daily-test']}>
        <Routes>
          <Route path="/daily-test" element={<DailyTestPage />} />
          <Route path={MOVE_TREES_ROUTE_PATH} element={<h1>Move trees</h1>} />
        </Routes>
      </MemoryRouter>,
    ),
  );
  expect(screen.getByText('No lines yet')).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole('button', { name: 'Go to your move trees' }),
  );
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});

it('keeps the page around the error when it fails to load', async () => {
  // Given settings that fail to load
  cleanup();
  vi.useRealTimers();
  failRequestsTo('/rest/v1/profiles');
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser());

  // When the page opens
  render(
    <QueryClientProvider client={client}>
      <DailyTestPage />
    </QueryClientProvider>,
    { wrapper: MemoryRouter },
  );

  // Then the error shows beside the board, under the usual heading
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't load your test",
  );
  expect(
    screen.getByRole('heading', { name: 'Daily test' }),
  ).toBeInTheDocument();
  expect(testSquare('e2')).toHaveAccessibleName('e2, white pawn');
});
