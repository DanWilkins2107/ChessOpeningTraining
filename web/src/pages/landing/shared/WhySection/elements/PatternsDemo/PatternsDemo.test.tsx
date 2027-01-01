import { render } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { wait } from '../../../../../../tests-shared/playBoard';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { INTERMEDIATE_PATTERNS } from '../../../../elements/Why800To1500/elements/patterns/patterns.constants';
import { NEW_TO_CHESS_PATTERNS } from '../../../../elements/WhyNewToChess/elements/patterns/patterns.constants';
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
  render(<PatternsDemo patterns={NEW_TO_CHESS_PATTERNS} />);
  wait(1099);
  expect(shown()).toEqual({ name: 'Learn Openings', attacked: [] });
  expect(hasPieceOn('f3')).toBe(false);

  // When its time is up
  wait(1);

  // Then the move is played and its target marked
  expect(shown()).toEqual({ name: 'Learn Openings', attacked: ['e5'] });
  expect(hasPieceOn('f3')).toBe(true);

  // And it stays up long enough to read
  wait(3399);
  expect(shown().name).toBe('Learn Openings');
  wait(1);
  expect(shown()).toEqual({ name: 'Learn Tactics', attacked: [] });
});

it('goes through every pattern, then starts again', () => {
  // Given the demo
  render(<PatternsDemo patterns={NEW_TO_CHESS_PATTERNS} />);

  // When four patterns have been played
  const played = [];
  for (let turn = 0; turn < 4; turn++) {
    wait(1100);
    played.push(shown());
    wait(3400);
  }

  // Then each came up in order, and the first came round again
  expect(played).toEqual([
    { name: 'Learn Openings', attacked: ['e5'] },
    { name: 'Learn Tactics', attacked: ['a8', 'e8'] },
    { name: 'Learn Checkmates', attacked: ['g8'] },
    { name: 'Learn Openings', attacked: ['e5'] },
  ]);
});

it('stays on the first pattern, played, with reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);
  render(<PatternsDemo patterns={NEW_TO_CHESS_PATTERNS} />);

  // When time passes
  wait(10_000);

  // Then nothing has moved
  expect(shown()).toEqual({ name: 'Learn Openings', attacked: ['e5'] });
  expect(hasPieceOn('f3')).toBe(true);
});

it('holds the Greek Gift on h7 before continuing to mate', () => {
  // Given the tactics lesson
  render(<PatternsDemo patterns={[INTERMEDIATE_PATTERNS[1]]} />);
  wait(1100);

  // When the bishop checks on h7
  expect(shown().attacked).toEqual(['g8']);
  expect(hasPieceOn('d3')).toBe(false);
  wait(2199);
  expect(hasPieceOn('g8')).toBe(true);

  // Then the king captures and the attack continues
  wait(1);
  expect(hasPieceOn('g8')).toBe(false);
  expect(shown().attacked).toEqual([]);
  for (let move = 3; move <= 15; move++) wait(900);
  expect(shown().attacked).toEqual(['e7']);
});

it('holds the completed French Defence with reduced motion', () => {
  setReducedMotion(true);
  render(<PatternsDemo patterns={INTERMEDIATE_PATTERNS} />);

  wait(10_000);

  expect(shown()).toEqual({ name: 'Learn Openings', attacked: ['b4'] });
  expect(hasPieceOn('a3')).toBe(true);
});
