import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { wait } from '../../../../tests-shared/playBoard';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import {
  observerCreated,
  disconnect,
  fakeIntersectionObserver,
  observe,
  reportOnScreen,
} from '../../tests-shared/fakeIntersectionObserver';
import { TrainSection } from './TrainSection';

const PLAY = 'Play your own moves';
const OPPONENTS_MOVES = 'Train your opponent’s moves';
const OPPONENTS_OPTIONS = 'Know your opponent’s options';

const PLAY_MS = 9400;
const OPPONENTS_MOVES_MS = 7500;
const OPPONENTS_OPTIONS_MS = 6700;
const COMEBACK_MS = 5500;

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

const openModes = () =>
  screen
    .getAllByRole('button', { expanded: true })
    .map((button) => button.textContent);

const openMode = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));

const demoSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`), hidden: true });

const demoBoard = () => demoSquare('a1').closest('[inert]')!;

const marks = () =>
  [...demoBoard().querySelectorAll('.move-mark')].map((mark) =>
    mark.getAttribute('data-correct') === 'true' ? 'tick' : 'cross',
  );

// A timer only sets the next one once React has rendered, so this goes in steps
// no longer than the shortest frame.
function playFor(ms: number) {
  for (let left = ms; left > 0; left -= 100) wait(Math.min(left, 100));
}

function renderOnScreen() {
  const view = render(<TrainSection />);
  reportOnScreen(false, true);
  return view;
}

it('waits on the first mode until the board is well on screen', () => {
  // Given the section below the screen
  render(<TrainSection />);

  // When time passes without it coming on screen
  reportOnScreen(false);
  playFor(PLAY_MS);

  // Then the board hasn't moved, and is still being watched for
  expect(openModes()).toEqual([PLAY]);
  expect(demoSquare('c5')).toHaveAccessibleName('c5');
  expect(observe).toHaveBeenCalledExactlyOnceWith(demoBoard());
  expect(observerCreated).toHaveBeenCalledExactlyOnceWith({ threshold: 0.4 });
  expect(disconnect).not.toHaveBeenCalled();
});

it('plays the opponent’s move, then marks yours', () => {
  // Given the section on screen
  renderOnScreen();

  // When the first position has been up for its time
  playFor(1100);
  expect(demoSquare('c5')).toHaveAccessibleName('c5');
  playFor(100);

  // Then the opponent's bishop comes out, with nothing marked
  expect(demoSquare('c5')).toHaveAccessibleName(/bishop/i);
  expect(marks()).toEqual([]);

  // And your knight move gets a cross
  playFor(1500);
  expect(demoSquare('c3')).toHaveAccessibleName(/knight/i);
  expect(marks()).toEqual(['cross']);

  // And your second try gets a tick
  playFor(1500 + 900);
  expect(demoSquare('c3')).toHaveAccessibleName(/pawn/i);
  expect(marks()).toEqual(['tick']);
});

it('opens each mode in turn, brings back the missed move, then repeats', () => {
  // Given the section on screen
  renderOnScreen();

  // When each mode finishes, then the next one opens
  playFor(PLAY_MS - 100);
  expect(openModes()).toEqual([PLAY]);
  playFor(100);
  expect(openModes()).toEqual([OPPONENTS_MOVES]);
  playFor(OPPONENTS_MOVES_MS);
  expect(openModes()).toEqual([OPPONENTS_OPTIONS]);
  expect(screen.queryByText(/^You missed c3/)).not.toBeInTheDocument();
  playFor(OPPONENTS_OPTIONS_MS);

  // Then the missed move comes back in the first mode
  expect(openModes()).toEqual([PLAY]);
  expect(screen.getByText(/^You missed c3/)).toBeInTheDocument();

  // And it all starts again
  playFor(COMEBACK_MS);
  expect(screen.queryByText(/^You missed c3/)).not.toBeInTheDocument();
  playFor(PLAY_MS);
  expect(openModes()).toEqual([OPPONENTS_MOVES]);
});

it('repeats a mode you open, starting from its first position', () => {
  // Given the first mode part way through
  renderOnScreen();
  playFor(1200);

  // When you open another
  openMode(OPPONENTS_MOVES);

  // Then the board starts it, and keeps to it
  expect(openModes()).toEqual([OPPONENTS_MOVES]);
  expect(demoSquare('e5')).toHaveAccessibleName('e5');
  playFor(OPPONENTS_MOVES_MS - 100);
  expect(demoSquare('e5')).toHaveAccessibleName(/pawn/i);
  playFor(100);
  expect(openModes()).toEqual([OPPONENTS_MOVES]);
  expect(demoSquare('e5')).toHaveAccessibleName('e5');
});

it('keeps the open mode open when you click it, without restarting it', () => {
  // Given the first mode part way through
  renderOnScreen();
  playFor(1200);

  // When you click it
  openMode(PLAY);

  // Then it carries on from where it was, and doesn't move on
  expect(demoSquare('c5')).toHaveAccessibleName(/bishop/i);
  playFor(PLAY_MS);
  expect(openModes()).toEqual([PLAY]);
});

it('keeps to the current position’s time when you click the open mode', () => {
  // Given the first position part way through its time
  renderOnScreen();
  playFor(600);

  // When you click its mode
  openMode(PLAY);

  // Then the next position comes when it was going to
  playFor(500);
  expect(demoSquare('c5')).toHaveAccessibleName('c5');
  playFor(100);
  expect(demoSquare('c5')).toHaveAccessibleName(/bishop/i);
});

it('goes back to the whole line after a comeback you clicked', () => {
  // Given the missed move coming back
  renderOnScreen();
  playFor(PLAY_MS + OPPONENTS_MOVES_MS + OPPONENTS_OPTIONS_MS);

  // When you click its mode and it finishes
  openMode(PLAY);
  playFor(COMEBACK_MS);

  // Then the mode plays with its own text
  expect(openModes()).toEqual([PLAY]);
  expect(screen.queryByText(/^You missed c3/)).not.toBeInTheDocument();
});

it('shows each mode’s last position, and never moves, with reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);

  // When the section comes on screen
  renderOnScreen();

  // Then the first mode's line is finished, with nothing left to run
  expect(demoSquare('d3')).toHaveAccessibleName(/pawn/i);
  expect(vi.getTimerCount()).toBe(0);

  // And another mode opens on its last position
  openMode(OPPONENTS_OPTIONS);
  expect(openModes()).toEqual([OPPONENTS_OPTIONS]);
  expect(demoSquare('d6')).toHaveAccessibleName(/pawn/i);
  expect(marks()).toEqual(['tick']);
  expect(vi.getTimerCount()).toBe(0);
});

it('stops watching the screen once it has started', () => {
  // Given the section below the screen
  render(<TrainSection />);

  // When it comes on screen
  reportOnScreen(true);

  // Then it no longer watches
  expect(disconnect).toHaveBeenCalledOnce();
});

it('stops watching and playing once it is gone', () => {
  // Given a section part way through playing
  const { unmount } = renderOnScreen();
  disconnect.mockClear();

  // When it leaves the page
  unmount();

  // Then nothing is left running
  expect(disconnect).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});
