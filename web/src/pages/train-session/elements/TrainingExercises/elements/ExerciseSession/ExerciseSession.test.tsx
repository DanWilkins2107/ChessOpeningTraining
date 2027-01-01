import type { ComponentProps } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  playSquares,
  testSquare,
  wait,
} from '../../../../../../tests-shared/playBoard';
import {
  BLACK_LINE,
  BOTH_SPLITS,
  LINE,
  OTHER_COLOUR,
  OWN_SPLIT,
  SPLIT,
} from '../../../../tests-shared/sessionExercises';
import { ExerciseSession } from './ExerciseSession';
import type { ProfileSettingValues } from '../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

type Props = ComponentProps<typeof ExerciseSession>;

function renderSession(
  { trees, exercises }: Omit<Props, 'onScore'>,
  settings?: ProfileSettingValues,
) {
  const onScore = vi.fn<Props['onScore']>();
  render(
    withLoadedSettings(
      <ExerciseSession trees={trees} exercises={exercises} onScore={onScore} />,
      settings,
    ),
  );
  return onScore;
}

// Picks the first exercise first, then whichever wasn't just played.
const makePicksAlternate = () =>
  // mock-reason: the pick is random, and the test needs a known order.
  vi.spyOn(Math, 'random').mockReturnValue(0.4);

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
  it('asks for your move', () => {
    renderSession(LINE);

    expect(
      screen.getByRole('heading', { name: 'Your move' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Play the line as White')).toBeInTheDocument();
    expect(status()).toHaveTextContent('Play the move from your move tree.');
    expect(screen.getByText('0 moves trained')).toBeInTheDocument();
    expect(
      screen.queryByRole('list', { name: 'Moves in this split' }),
    ).not.toBeInTheDocument();
  });

  it('marks the right move, then plays the reply', () => {
    // Given a line that goes on 3. Bc4 Bc5
    renderSession(LINE);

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
    expect(status()).toHaveTextContent('Play the move from your move tree.');
    expect(sessionButton('Show move')).toHaveAttribute(
      'aria-disabled',
      'false',
    );
  });

  it('asks again after a wrong move, leaving the board as it was', () => {
    renderSession(LINE);

    playSquares('f1', 'b5');

    expect(status()).toHaveTextContent('Wrong move, try again');
    expect(testSquare('f1')).toHaveAccessibleName('f1, white bishop');
    expect(screen.getByText('0 moves trained')).toBeInTheDocument();
  });

  it('shows the move for long enough to read it', () => {
    renderSession(LINE);

    fireEvent.click(sessionButton('Show move'));

    expect(testSquare('c4')).toHaveAccessibleName('c4, white bishop');
    wait(1499);
    expect(status()).toHaveTextContent('The move was Bc4');
    wait(1);
    expect(testSquare('c5')).toHaveAccessibleName('c5, black bishop');
  });

  it('ignores moves and Show move until the reply has come', () => {
    // Given a move just played
    renderSession(LINE);
    playSquares('f1', 'c4');

    // When a move is tried for Black, and Show move is clicked
    playSquares('d7', 'd5');
    fireEvent.click(sessionButton('Show move'));

    // Then neither does anything
    expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
    expect(status()).toHaveTextContent('Correct');
    expect(screen.getByText('1 move trained')).toBeInTheDocument();
  });

  it('ends on how many were right first time', () => {
    // Given a line of three moves
    renderSession(LINE);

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

  it('ignores moves once complete', () => {
    renderSession(LINE);
    showAndWait('Show move');
    showAndWait('Show move');
    showAndWait('Show move');

    playSquares('d7', 'd6');

    expect(testSquare('d7')).toHaveAccessibleName('d7, black pawn');
    expect(status()).toHaveTextContent('Line complete: 0 of 3 right');
  });
});

it('plays a line as Black, from its own start position', () => {
  // Given a line that starts after 1. e4
  renderSession(BLACK_LINE);
  expect(screen.getByText('Play the line as Black')).toBeInTheDocument();
  expect(testSquare('e4')).toHaveAccessibleName('e4, white pawn');
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );

  // When both of its moves are played
  answer('c7', 'c5');
  expect(testSquare('f3')).toHaveAccessibleName('f3, white knight');
  answer('d7', 'd6');

  // Then both count, and the score goes green
  expect(status()).toHaveTextContent('Line complete: 2 of 2 right');
  expect(status()).toHaveAttribute('data-tone', 'right');
});

it("asks for the opponent's moves, from your side of the board", () => {
  // Given a Black move tree's line, played as White
  renderSession(OTHER_COLOUR);
  expect(
    screen.getByRole('heading', { name: "Opponent's move" }),
  ).toBeInTheDocument();
  expect(screen.getByText('Play the line as White')).toBeInTheDocument();
  expect(status()).toHaveTextContent('What does White play here?');
  expect(screen.getAllByRole('gridcell')[0]).toHaveAccessibleName(
    'h1, white rook',
  );

  // When all of White's moves are played
  answer('e4', 'e5');
  expect(testSquare('f5')).toHaveAccessibleName('f5, black bishop');
  answer('g1', 'f3');
  answer('f1', 'e2');

  // Then the line is complete
  expect(status()).toHaveTextContent('Line complete: 3 of 3 right');
});

describe('a split', () => {
  it("asks for the opponent's replies", () => {
    renderSession(SPLIT);

    expect(
      screen.getByRole('heading', { name: 'Find 3 replies' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Black's moves in your move trees"),
    ).toBeInTheDocument();
    expect(status()).toHaveTextContent('What can Black play here?');
    expect(foundMoves()).toEqual([
      ['?', 'left'],
      ['?', 'left'],
      ['?', 'left'],
    ]);
  });

  it('takes a found move back, to ask for the rest', () => {
    renderSession(SPLIT);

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

  it('says when a move has already been found', () => {
    renderSession(SPLIT);
    answer('b8', 'c6');

    playSquares('b8', 'c6');

    expect(status()).toHaveTextContent("You've already found Nc6");
    expect(screen.getByText('1 move trained')).toBeInTheDocument();
  });

  it('shows every move left, and ends', () => {
    // Given one move found
    renderSession(SPLIT);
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
      ['Nf6 missed', 'missed'],
      ['d6 missed', 'missed'],
    ]);
  });

  it('names a single move left', () => {
    renderSession(SPLIT);
    answer('b8', 'c6');
    answer('g8', 'f6');

    fireEvent.click(sessionButton('Show move'));

    expect(status()).toHaveTextContent('The move was d6');
  });
});

it('asks for your own moves in an own split', () => {
  renderSession(OWN_SPLIT);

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

it('scores each move as it is played or shown', () => {
  // Given a line of three moves
  const onScore = renderSession(LINE);
  const scored = () =>
    onScore.mock.calls.map(([{ path, correct }]) => [path.at(-1), correct]);

  // When a wrong move is tried, then nothing is scored
  playSquares('f1', 'b5');
  expect(scored()).toEqual([]);

  // When one is played after it, one is right and one is shown
  answer('f1', 'c4');
  answer('c2', 'c3');
  showAndWait('Show move');

  // Then each is scored once
  expect(scored()).toEqual([
    ['Bc4', false],
    ['c3', true],
    ['d3', false],
  ]);
});

it('scores every move left when a split is shown', () => {
  const onScore = renderSession(SPLIT);

  showAndWait('Show moves');

  expect(onScore.mock.calls.map(([{ path }]) => path.at(-1))).toEqual([
    'Nc6',
    'Nf6',
    'd6',
  ]);
});

it('starts the next split with every move left to find', () => {
  makePicksAlternate();
  renderSession(BOTH_SPLITS);
  showAndWait('Show moves');

  fireEvent.click(sessionButton('Next exercise'));

  expect(foundMoves()).toEqual([
    ['?', 'left'],
    ['?', 'left'],
    ['?', 'left'],
  ]);
  expect(screen.getByText('3 moves trained')).toBeInTheDocument();
});

it('goes on to another exercise, and back to the first', () => {
  // Given a finished line, with another to follow
  makePicksAlternate();
  renderSession({
    trees: [...BLACK_LINE.trees, ...LINE.trees],
    exercises: [...BLACK_LINE.exercises, ...LINE.exercises],
  });
  act(() => sessionButton('Show move').focus());
  showAndWait('Show move');
  showAndWait('Show move');

  // When the user goes on
  fireEvent.click(sessionButton('Next exercise'));

  // Then the next line opens, with the count carried over and focus kept
  expect(screen.getByText('Play the line as White')).toBeInTheDocument();
  expect(status()).toHaveTextContent('Play the move from your move tree.');
  expect(screen.getByText('2 moves trained')).toBeInTheDocument();
  expect(sessionButton('Show move')).toHaveFocus();

  // And the first comes back after it, starting afresh
  showAndWait('Show move');
  showAndWait('Show move');
  showAndWait('Show move');
  fireEvent.click(sessionButton('Next exercise'));
  answer('c7', 'c5');
  answer('d7', 'd6');
  expect(status()).toHaveTextContent('Line complete: 2 of 2 right');
});

it('follows the board settings', async () => {
  await act(async () => {
    renderSession(LINE, { animate_pieces: false, show_move_hints: false });
  });

  fireEvent.click(testSquare('b1'));

  expect(testSquare('b1')).toHaveClass('board-square-selected');
  expect(testSquare('c3')).not.toHaveClass('board-square-target');
  expect(document.querySelector('.board-piece')).toHaveClass(
    'board-piece-still',
  );
});
