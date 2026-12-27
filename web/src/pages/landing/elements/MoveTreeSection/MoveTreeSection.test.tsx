import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { wait } from '../../../../tests-shared/playBoard';
import { MoveTreeSection } from './MoveTreeSection';

const FULL_TREE = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Nxe5 c5 Nf3 d6 d4 e6 d4 d5 Nc3'.split(
  ' ',
);

const observe = vi.fn();
const disconnect = vi.fn();
let options: IntersectionObserverInit | undefined;
let report: (...onScreen: boolean[]) => void;

beforeEach(() => {
  vi.useFakeTimers();
  setReducedMotion(false);
  // mock-reason: jsdom lays nothing out, so nothing is ever on screen.
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe = observe;
      disconnect = disconnect;
      constructor(
        callback: (entries: { isIntersecting: boolean }[]) => void,
        init?: IntersectionObserverInit,
      ) {
        options = init;
        report = (...onScreen) =>
          act(() =>
            callback(onScreen.map((isIntersecting) => ({ isIntersecting }))),
          );
      }
    },
  );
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

const demoSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`), hidden: true });

it('waits at the first move until the board is well on screen', () => {
  // Given the section below the screen
  render(<MoveTreeSection />);

  // When time passes without it coming on screen
  report(false);
  wait(60_000);

  // Then the tree is still at its first move, watching for the board
  expect(shownMoves()).toEqual(['e4']);
  expect(observe).toHaveBeenCalledExactlyOnceWith(
    demoSquare('e4').closest('[inert]'),
  );
  expect(options).toEqual({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('grows one move at a time once on screen, playing each on the board', () => {
  // Given the section scrolled onto the screen
  render(<MoveTreeSection />);
  report(false, true);

  // When your first move has been up for its time
  wait(1199);
  expect(shownMoves()).toEqual(['e4']);
  wait(1);

  // Then their reply joins the tree and is played on the board
  expect(shownMoves()).toEqual(['e4', 'e5']);
  expect(currentMoves()).toEqual(['e5']);
  expect(demoSquare('e5')).toHaveAccessibleName(/pawn/i);

  // And your answer follows sooner
  wait(899);
  expect(shownMoves()).toEqual(['e4', 'e5']);
  wait(1);
  expect(shownMoves()).toEqual(['e4', 'e5', 'Nf3']);
});

it('goes back to the earlier move before adding another reply to it', () => {
  // Given a tree with its first line built
  render(<MoveTreeSection />);
  report(true);
  for (const ms of [1200, 900, 1200, 900]) wait(ms);
  expect(shownMoves()).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']);

  // When the line has been up for its time
  wait(1200);

  // Then the board goes back to the move they'll reply to
  expect(shownMoves()).toHaveLength(5);
  expect(litMoves()).toEqual(['e4', 'e5', 'Nf3']);
  expect(currentMoves()).toEqual(['Nf3']);

  // And their other reply joins from there
  wait(1299);
  expect(shownMoves()).toHaveLength(5);
  wait(1);
  expect(litMoves()).toEqual(['e4', 'e5', 'Nf3', 'Nf6']);

  // And later moves come quicker
  wait(629);
  expect(shownMoves()).toHaveLength(6);
  wait(1);
  expect(currentMoves()).toEqual(['Nxe5']);
});

it('stops once the tree is built, with every line standing out', () => {
  // Given the section on screen
  render(<MoveTreeSection />);
  report(true);

  // When it has had time to finish
  for (let step = 0; step < 30; step += 1) wait(1300);

  // Then the whole tree stands out, and nothing is left to run
  expect(shownMoves()).toEqual(FULL_TREE);
  expect(litMoves()).toEqual(FULL_TREE);
  expect(currentMoves()).toEqual([]);
  expect(vi.getTimerCount()).toBe(0);
});

it('shows the finished tree straight away with reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);

  // When the section shows
  render(<MoveTreeSection />);

  // Then the tree is already built
  expect(litMoves()).toEqual(FULL_TREE);
  expect(currentMoves()).toEqual([]);
});

it('stops watching the screen once it has started', () => {
  // Given the section below the screen
  render(<MoveTreeSection />);

  // When it comes on screen
  report(true);

  // Then it no longer watches
  expect(disconnect).toHaveBeenCalledOnce();
});

it('stops watching and growing once it is gone', () => {
  // Given a section part way through growing
  const { unmount } = render(<MoveTreeSection />);
  report(true);
  disconnect.mockClear();

  // When it leaves the page
  unmount();

  // Then nothing is left running
  expect(disconnect).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});
