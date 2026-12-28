import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { wait } from '../../../../tests-shared/playBoard';
import {
  disconnect,
  fakeIntersectionObserver,
  observe,
  observerCreated,
  reportOnScreen,
} from '../../tests-shared/fakeIntersectionObserver';
import { MoveTreeSection } from './MoveTreeSection';

const FULL_TREE = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nxe5 c5 Nf3 d6 d4 e6 d4 d5 Nc3'.split(
  ' ',
);
// One for each move, and one for each of the 3 times the board goes back.
const GROWING_STEPS = FULL_TREE.length + 3;

beforeEach(() => {
  vi.useFakeTimers();
  setReducedMotion(false);
  fakeIntersectionObserver();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

const tree = () => screen.getByRole('img', { name: /^A move tree/ });

const sansOf = (selector: string) =>
  [...tree().querySelectorAll(selector)].map((move) => move.textContent);

const shownMoves = () => sansOf('g');
const litMoves = () => sansOf('g[data-lit="true"]');
const currentMoves = () => sansOf('g[data-current="true"]');

const runSteps = (steps: number) => {
  for (let step = 0; step < steps; step += 1)
    act(() => vi.advanceTimersToNextTimer());
};

const demoSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`), hidden: true });

it('waits at the first move until the board is well on screen', () => {
  // Given the section below the screen
  render(<MoveTreeSection />);

  // When time passes without it coming on screen
  reportOnScreen(false);
  wait(60_000);

  // Then the tree is still at its first move, watching for the board
  expect(shownMoves()).toEqual(['e4']);
  expect(observe).toHaveBeenCalledExactlyOnceWith(
    demoSquare('e4').closest('[inert]'),
  );
  expect(observerCreated).toHaveBeenCalledExactlyOnceWith({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('grows one move at a time once on screen, playing each on the board', () => {
  // Given the section scrolled onto the screen
  render(<MoveTreeSection />);
  reportOnScreen(false, true);

  // When your first move has been up for its time
  wait(449);
  expect(shownMoves()).toEqual(['e4']);
  wait(1);

  // Then their reply joins the tree and is played on the board
  expect(shownMoves()).toEqual(['e4', 'e5']);
  expect(currentMoves()).toEqual(['e5']);
  expect(demoSquare('e5')).toHaveAccessibleName(/pawn/i);

  // And your answer follows sooner
  wait(349);
  expect(shownMoves()).toEqual(['e4', 'e5']);
  wait(1);
  expect(shownMoves()).toEqual(['e4', 'e5', 'Nf3']);
});

it('goes back to the earlier move before adding another reply to it', () => {
  // Given a tree with its first line built
  render(<MoveTreeSection />);
  reportOnScreen(true);
  for (const ms of [450, 350, 450, 350]) wait(ms);
  expect(shownMoves()).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']);

  // When the line has been up for its time
  wait(450);

  // Then the board goes back to the move they'll reply to
  expect(shownMoves()).toHaveLength(5);
  expect(litMoves()).toEqual(['e4', 'e5', 'Nf3']);
  expect(currentMoves()).toEqual(['Nf3']);

  // And their other reply joins from there
  wait(399);
  expect(shownMoves()).toHaveLength(5);
  wait(1);
  expect(litMoves()).toEqual(['e4', 'e5', 'Nf3', 'Nf6']);
});

it('holds the finished tree, then grows it again from the start', () => {
  // Given the section on screen
  render(<MoveTreeSection />);
  reportOnScreen(true);

  // When the whole tree has been built
  runSteps(GROWING_STEPS);

  // Then every line stands out
  expect(shownMoves()).toEqual(FULL_TREE);
  expect(litMoves()).toEqual(FULL_TREE);
  expect(currentMoves()).toEqual([]);

  // And it stays up for a while before starting again
  wait(1999);
  expect(shownMoves()).toEqual(FULL_TREE);
  wait(1);
  expect(shownMoves()).toEqual(['e4']);
  wait(450);
  expect(shownMoves()).toEqual(['e4', 'e5']);
});

it('takes 5 to 10 seconds to go round', () => {
  // Given the section on screen
  render(<MoveTreeSection />);
  reportOnScreen(true);
  const start = Date.now();

  // When it has gone round once
  runSteps(GROWING_STEPS + 1);

  // Then it is back at the start in that time
  expect(shownMoves()).toEqual(['e4']);
  expect(Date.now() - start).toBeGreaterThanOrEqual(5000);
  expect(Date.now() - start).toBeLessThanOrEqual(10_000);
});

it('keeps to the finished tree with reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);

  // When the section comes on screen
  render(<MoveTreeSection />);
  reportOnScreen(true);

  // Then the tree is already built, and never starts again
  expect(litMoves()).toEqual(FULL_TREE);
  expect(currentMoves()).toEqual([]);
  expect(vi.getTimerCount()).toBe(0);
});

it('stops watching the screen once it has started', () => {
  // Given the section below the screen
  render(<MoveTreeSection />);

  // When it comes on screen
  reportOnScreen(true);

  // Then it no longer watches
  expect(disconnect).toHaveBeenCalledOnce();
});

it('stops watching and growing once it is gone', () => {
  // Given a section part way through growing
  const { unmount } = render(<MoveTreeSection />);
  reportOnScreen(true);
  disconnect.mockClear();

  // When it leaves the page
  unmount();

  // Then nothing is left running
  expect(disconnect).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});
