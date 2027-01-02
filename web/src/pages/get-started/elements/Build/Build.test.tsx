import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { Side } from '../../../../shared/Side/Side';
import {
  playSquares,
  testSquare,
  wait,
} from '../../../../tests-shared/playBoard';
import { parsePgn } from '../../../../shared/readyMadeMoveTrees/elements/parsePgn/parsePgn';
import type {
  RatingLevel,
  ReadyMadeMoveTree,
} from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { Build } from './Build';

const WHITE_TREE: ReadyMadeMoveTree = {
  id: 'open_game',
  name: 'Open Game',
  side: Side.White,
  levels: [],
  moves: parsePgn('1. e4 {Take space.} e5 (1... c5 2. c3) 2. Nf3'),
};

const THREE_LINE_TREE: ReadyMadeMoveTree = {
  ...WHITE_TREE,
  moves: parsePgn('1. e4 e5 (1... c5 2. c3) 2. Nf3 Nc6 (2... d6 3. d4) 3. Bc4'),
};

const BLACK_TREE: ReadyMadeMoveTree = {
  id: 'caro_kann',
  name: 'Caro-Kann',
  side: Side.Black,
  levels: [],
  moves: parsePgn('1. e4 c6'),
};

beforeEach(() => {
  vi.useFakeTimers();
  return () => vi.useRealTimers();
});

const renderBuild = (tree = WHITE_TREE, level: RatingLevel = '800_to_1500') => {
  const onNext = vi.fn();
  render(<Build level={level} tree={tree} onNext={onNext} />, {
    wrapper: MemoryRouter,
  });
  return onNext;
};

const promptHeading = () =>
  screen.getByRole('heading', { level: 2 }).textContent;
const promptDetail = () =>
  document.querySelector('.prompt-title-detail')?.textContent;
const arrow = () => document.querySelector('.hint-arrow');
const clickButton = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));
const builtMoves = () =>
  [...document.querySelectorAll('.move-list-move')].map(
    ({ textContent }) => textContent,
  );

const buildFirstLine = () => {
  playSquares('e2', 'e4');
  wait(900);
  playSquares('g1', 'f3');
};

it('names the tree, and explains their move below with an arrow', () => {
  renderBuild();

  expect(promptHeading()).toBe('Open Game');
  expect(promptDetail()).toBe('Take space.');
  expect(arrow()).not.toBeNull();
});

it('replies by itself, then asks for a move that has no reason', () => {
  // Given their first move
  renderBuild();
  playSquares('e2', 'e4');
  expect(promptDetail()).toBe('They play e5.');
  expect(arrow()).toBeNull();

  // When the opponent has had time to reply
  wait(900);

  // Then it's their turn again, with both moves in the tree
  expect(testSquare('e5')).toHaveAccessibleName(/pawn/i);
  expect(promptDetail()).toBe('Follow the arrow.');
  expect(builtMoves()).toEqual(['e4', 'e5']);
});

it('announces the suggested move only on the player’s turn', () => {
  renderBuild();
  const status = screen.getByRole('status');
  expect(status).toHaveTextContent('Play e4.');

  playSquares('e2', 'e4');
  expect(status).not.toHaveTextContent('Play ');

  wait(900);
  expect(status).toHaveTextContent('Play Nf3.');
});

it('refuses another move until they follow the arrow', () => {
  // Given a different move
  renderBuild();
  playSquares('d2', 'd4');

  // Then it isn't played, and an error says so
  expect(screen.getByRole('alert')).toHaveTextContent(
    'Wrong move. Follow the arrow.',
  );
  expect(builtMoves()).toEqual([]);

  // When they follow the arrow
  playSquares('e2', 'e4');

  // Then the error goes
  expect(screen.queryByRole('alert')).toBeNull();
  expect(builtMoves()).toEqual(['e4']);
});

it('plays the move for them, but not during the reply', () => {
  renderBuild();

  clickButton('Play it for me');
  clickButton('Play it for me');

  expect(builtMoves()).toEqual(['e4']);
  expect(
    screen.getByRole('button', { name: 'Play it for me' }),
  ).toHaveAttribute('aria-disabled', 'true');
});

it('ignores moves on the board during the reply', () => {
  renderBuild();
  playSquares('e2', 'e4');

  playSquares('d7', 'd5');

  expect(builtMoves()).toEqual(['e4']);
  expect(screen.queryByRole('alert')).toBeNull();
});

it('goes back to the split for the next line', () => {
  // Given a finished first line
  renderBuild();
  buildFirstLine();
  expect(promptHeading()).toBe('First line added');
  expect(promptDetail()).toBe('Open Game · line 1 of 2');

  // When they add another reply
  clickButton('Add another reply');

  // Then the board is back at the split, and waits longer to reply
  expect(promptHeading()).toBe('Open Game');
  expect(promptDetail()).toBe('What if they play c5?');
  wait(2199);
  expect(builtMoves()).toEqual(['e4', 'e5', 'Nf3']);
  wait(1);
  expect(builtMoves()).toEqual(['e4', 'e5', 'c5', 'Nf3']);
});

it('leads into training once every line is built', () => {
  // Given every line built
  const onNext = renderBuild();
  buildFirstLine();
  clickButton('Add another reply');
  wait(2200);
  playSquares('c2', 'c3');
  expect(promptHeading()).toBe('Your move tree is ready');

  // When they start training
  clickButton('Start training');

  // Then onboarding moves on
  expect(onNext).toHaveBeenCalledOnce();
});

it.each(['new_to_chess', 'under_800'] as const)(
  'builds the first line and the earliest split for %s',
  (level) => {
    // Given a tree whose second line listed isn't the earliest split
    renderBuild(THREE_LINE_TREE, level);
    buildFirstLine();
    wait(900);
    playSquares('f1', 'c4');
    expect(promptDetail()).toBe('Open Game · line 1 of 2');

    // When they build the other line
    clickButton('Add another reply');
    expect(promptDetail()).toBe('What if they play c5?');
    wait(2200);
    playSquares('c2', 'c3');

    // Then the tree is ready, without the third line
    expect(promptHeading()).toBe('Your move tree is ready');
    expect(builtMoves()).not.toContain('d6');
  },
);

it('builds every line from 800', () => {
  renderBuild(THREE_LINE_TREE);
  buildFirstLine();
  wait(900);
  playSquares('f1', 'c4');

  expect(promptDetail()).toBe('Open Game · line 1 of 3');
});

it('lets White move first when they play Black', () => {
  renderBuild(BLACK_TREE);
  expect(promptDetail()).toBe('They play e4.');

  wait(900);

  expect(promptDetail()).toBe('Follow the arrow.');
});

it('can be skipped to sign up at every point', () => {
  const skip = () => screen.getByRole('link', { name: 'Skip to sign up' });
  renderBuild();
  expect(skip()).toHaveAttribute('href', '/sign-up?tree=open_game');

  playSquares('e2', 'e4');
  expect(skip()).toBeInTheDocument();

  wait(900);
  playSquares('g1', 'f3');
  expect(skip()).toBeInTheDocument();

  clickButton('Add another reply');
  wait(2200);
  playSquares('c2', 'c3');
  expect(skip()).toBeInTheDocument();
});
