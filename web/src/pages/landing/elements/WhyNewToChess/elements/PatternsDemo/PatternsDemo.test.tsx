import { render } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { wait } from '../../../../../../tests-shared/playBoard';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { PatternsDemo } from './PatternsDemo';

beforeEach(() => {
  vi.useFakeTimers();
  setReducedMotion(false);
});

afterEach(() => {
  vi.useRealTimers();
});

const shown = () => ({
  name: document.querySelector('figcaption p')!.textContent,
  attacked: [...document.querySelectorAll('[data-target]')].map((target) =>
    target.getAttribute('data-target'),
  ),
});

const hasPieceOn = (square: string) =>
  document.querySelector(`[aria-label^="${square}, "]`) !== null;

it('plays the move after a moment, then marks what it attacks', () => {
  // Given the first pattern, before its move
  render(<PatternsDemo />);
  wait(1099);
  expect(shown()).toEqual({ name: 'An opening move', attacked: [] });
  expect(hasPieceOn('f3')).toBe(false);

  // When its time is up
  wait(1);

  // Then the move is played and its target marked
  expect(shown()).toEqual({ name: 'An opening move', attacked: ['e5'] });
  expect(hasPieceOn('f3')).toBe(true);

  // And it stays up long enough to read
  wait(3399);
  expect(shown().name).toBe('An opening move');
  wait(1);
  expect(shown()).toEqual({ name: 'The fork', attacked: [] });
});

it('goes through every pattern, then starts again', () => {
  // Given the demo
  render(<PatternsDemo />);

  // When five patterns have been played
  const played = [];
  for (let turn = 0; turn < 5; turn++) {
    wait(1100);
    played.push(shown());
    wait(3400);
  }

  // Then each came up in order, and the first came round again
  expect(played).toEqual([
    { name: 'An opening move', attacked: ['e5'] },
    { name: 'The fork', attacked: ['a8', 'e8'] },
    { name: 'The pin', attacked: ['e8'] },
    { name: 'The back-rank mate', attacked: ['g8'] },
    { name: 'An opening move', attacked: ['e5'] },
  ]);
});

it('stays on the first pattern, played, with reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);
  render(<PatternsDemo />);

  // When time passes
  wait(10_000);

  // Then nothing has moved
  expect(shown()).toEqual({ name: 'An opening move', attacked: ['e5'] });
  expect(hasPieceOn('f3')).toBe(true);
});
