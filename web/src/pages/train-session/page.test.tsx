import { act, fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { playSquares, testSquare, wait } from '../../tests-shared/playBoard';
import { STUB_EXERCISES } from './elements/stubExercises/stubExercises.constants';
import { TrainSession } from './page';

const [LINE, SPLIT, OWN_SPLIT, OTHER_COLOUR] = STUB_EXERCISES;

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const renderSession = async (...exercises: ExercisePlay[]) => {
  const router = createMemoryRouter(
    [
      {
        path: '/train/session',
        element: <TrainSession exercises={exercises} />,
      },
      { path: '*', element: null },
    ],
    { initialEntries: ['/train/session'] },
  );
  await act(async () => {
    render(<RouterProvider router={router} />);
  });
  return router;
};

const sessionButton = (name: string) => screen.getByRole('button', { name });

const answer = (from: string, to: string) => {
  playSquares(from, to);
  wait(700);
};

const showAndWait = (name: string) => {
  fireEvent.click(sessionButton(name));
  wait(1500);
};

const status = () => screen.getByRole('status');

const foundMoves = () =>
  [...screen.getByRole('list', { name: 'Moves in this split' }).children].map(
    (move) => [move.textContent, move.getAttribute('data-state')],
  );

describe('a line', () => {
  it('asks for your move', async () => {
    await renderSession(LINE);

    expect(
      screen.getByRole('heading', { name: 'Your move' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Play the line as White')).toBeInTheDocument();
    expect(status()).toHaveTextContent('Play the move from your repertoire.');
    expect(screen.getByText('0 moves trained')).toBeInTheDocument();
    expect(
      screen.queryByRole('list', { name: 'Moves in this split' }),
    ).not.toBeInTheDocument();
  });

  it('marks the right move, then plays the reply', async () => {
    // Given a line that goes on 3. Bc4 Bc5
    await renderSession(LINE);

    // When Bc4 is played
    playSquares('f1', 'c4');

    // Then it is marked correct, and the board waits for the reply
    expect(status()).toHaveTextContent('Correct');
    expect(testSquare('c4')).toHaveAccessibleName('c4, white bishop');
    expect(screen.getByText('1 move trained')).toBeInTheDocument();
    expect(sessionButton('Show move')).toHaveAttribute('aria-disabled', 'true');

    // And the reply comes, asking for the next move
    wait(699);
    expect(status()).toHaveTextContent('Correct');
    wait(1);
    expect(testSquare('c5')).toHaveAccessibleName('c5, black bishop');
    expect(status()).toHaveTextContent('Play the move from your repertoire.');
    expect(sessionButton('Show move')).toHaveAttribute(
      'aria-disabled',
      'false',
    );
  });

  it('asks again after a wrong move, leaving the board as it was', async () => {
    await renderSession(LINE);

    playSquares('f1', 'b5');

    expect(status()).toHaveTextContent('Wrong move, try again');
    expect(testSquare('f1')).toHaveAccessibleName('f1, white bishop');
    expect(screen.getByText('0 moves trained')).toBeInTheDocument();
  });

  it('shows the move for long enough to read it', async () => {
    await renderSession(LINE);

    fireEvent.click(sessionButton('Show move'));

    expect(testSquare('c4')).toHaveAccessibleName('c4, white bishop');
    wait(1499);
    expect(status()).toHaveTextContent('The move was Bc4');
    wait(1);
    expect(testSquare('c5')).toHaveAccessibleName('c5, black bishop');
  });

  it('ignores moves and Show move until the reply has come', async () => {
    // Given a move just played
    await renderSession(LINE);
    playSquares('f1', 'c4');

    // When a move is tried for Black, and Show move is clicked
    playSquares('d7', 'd5');
    fireEvent.click(sessionButton('Show move'));

    // Then neither does anything
    expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
    expect(status()).toHaveTextContent('Correct');
    expect(screen.getByText('1 move trained')).toBeInTheDocument();
  });

  it('ends on how many were right first time', async () => {
    // Given a line of three moves
    await renderSession(LINE);

    // When one is played after a wrong try, one is shown and one is right
    playSquares('f1', 'b5');
    answer('f1', 'c4');
    showAndWait('Show move');
    answer('d2', 'd3');

    // Then only the last counts, and the final position stays
    expect(status()).toHaveTextContent('Line complete: 1 of 3 right');
    expect(status()).toHaveAttribute('data-tone', 'idle');
    expect(testSquare('d3')).toHaveAccessibleName('d3, white pawn');
    expect(screen.getByText('3 moves trained')).toBeInTheDocument();
  });

  it('ignores moves once complete', async () => {
    await renderSession(LINE);
    showAndWait('Show move');
    showAndWait('Show move');
    showAndWait('Show move');

    playSquares('d7', 'd6');

    expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
    expect(status()).toHaveTextContent('Line complete: 0 of 3 right');
  });
});

describe('a split', () => {
  it("asks for the opponent's replies", async () => {
    await renderSession(SPLIT);

    expect(
      screen.getByRole('heading', { name: 'Find 3 replies' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Black's moves in your repertoire"),
    ).toBeInTheDocument();
    expect(status()).toHaveTextContent('What can Black play here?');
    expect(foundMoves()).toEqual([
      ['?', 'left'],
      ['?', 'left'],
      ['?', 'left'],
    ]);
  });

  it('takes a found move back, to ask for the rest', async () => {
    await renderSession(SPLIT);

    playSquares('b8', 'c6');
    expect(testSquare('c6')).toHaveAccessibleName('c6, black knight');
    wait(700);

    expect(testSquare('b8')).toHaveAccessibleName('b8, black knight');
    expect(foundMoves()).toEqual([
      ['Nc6', 'right'],
      ['?', 'left'],
      ['?', 'left'],
    ]);
  });

  it('says when a move has already been found', async () => {
    await renderSession(SPLIT);
    answer('b8', 'c6');

    playSquares('b8', 'c6');

    expect(status()).toHaveTextContent("You've already found Nc6");
    expect(screen.getByText('1 move trained')).toBeInTheDocument();
  });

  it('shows every move left, and ends', async () => {
    // Given one move found
    await renderSession(SPLIT);
    answer('b8', 'c6');

    // When the rest are shown
    fireEvent.click(sessionButton('Show moves'));

    // Then they are named, with the split's position still on the board
    expect(status()).toHaveTextContent('The moves were Nf6, d6');
    expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');

    // And the split ends
    wait(1500);
    expect(status()).toHaveTextContent('Split complete: 1 of 3 right');
    expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
    expect(foundMoves()).toEqual([
      ['Nc6', 'right'],
      ['✗ Nf6', 'missed'],
      ['✗ d6', 'missed'],
    ]);
  });

  it('names a single move left', async () => {
    await renderSession(SPLIT);
    answer('b8', 'c6');
    answer('g8', 'f6');

    fireEvent.click(sessionButton('Show move'));

    expect(status()).toHaveTextContent('The move was d6');
  });
});

it('asks for your own moves in an own split', async () => {
  await renderSession(OWN_SPLIT);

  expect(
    screen.getByRole('heading', { name: 'Find your 3 moves' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Your moves as White here')).toBeInTheDocument();
  expect(status()).toHaveTextContent('Which moves do you play here?');

  answer('f1', 'b5');
  answer('f1', 'c4');
  answer('d2', 'd4');

  expect(status()).toHaveTextContent('Split complete: 3 of 3 right');
  expect(status()).toHaveAttribute('data-tone', 'right');
});

it("asks for the opponent's moves, from your side of the board", async () => {
  await renderSession(OTHER_COLOUR);

  expect(
    screen.getByRole('heading', { name: "Opponent's move" }),
  ).toBeInTheDocument();
  expect(screen.getByText('Play the line as White')).toBeInTheDocument();
  expect(status()).toHaveTextContent('What does White play here?');
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );

  answer('e4', 'e5');
  answer('g1', 'f3');
  answer('f1', 'e2');

  expect(status()).toHaveTextContent('Line complete: 3 of 3 right');
});

it('goes on to the next exercise, and round to the first again', async () => {
  // Given a finished split, with a line to follow
  await renderSession(SPLIT, LINE);
  act(() => sessionButton('Show moves').focus());
  showAndWait('Show moves');

  // When the user goes on
  fireEvent.click(sessionButton('Next exercise'));

  // Then the line opens, with the count carried over and focus kept
  expect(
    screen.getByRole('heading', { name: 'Your move' }),
  ).toBeInTheDocument();
  expect(screen.getByText('3 moves trained')).toBeInTheDocument();
  expect(sessionButton('Show move')).toHaveFocus();

  // And the split comes back after it, starting afresh
  showAndWait('Show move');
  showAndWait('Show move');
  showAndWait('Show move');
  fireEvent.click(sessionButton('Next exercise'));
  expect(foundMoves()).toEqual([
    ['?', 'left'],
    ['?', 'left'],
    ['?', 'left'],
  ]);
});

it('leads to the repertoire when there is nothing to train', async () => {
  const router = await renderSession();
  expect(
    screen.getByRole('heading', { name: 'Nothing to train yet' }),
  ).toBeInTheDocument();

  await act(async () => {
    fireEvent.click(sessionButton('Go to your repertoire'));
  });

  expect(router.state.location.pathname).toBe('/repertoire');
});
