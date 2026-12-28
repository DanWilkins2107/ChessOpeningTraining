import { render } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { wait } from '../../../../../../tests-shared/playBoard';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { CardPile } from './CardPile';

const YOURS = 'What’s your move in this position?';
const OPPONENTS = 'What’s your opponent’s move in this position?';

beforeEach(() => {
  vi.useFakeTimers();
  setReducedMotion(false);
});

afterEach(() => {
  vi.useRealTimers();
});

const cardAt = (depth: number) => {
  const card = document.querySelector(`[data-depth="${depth}"]`)!;
  return {
    question: card.querySelector('p')!.firstChild!.textContent,
    ticked: card.querySelector('[data-shown="true"]') !== null,
    tucked: card.getAttribute('data-tucked') === 'true',
    hasPieceOn: (square: string) =>
      card.querySelector(`[aria-label^="${square}, "]`) !== null,
  };
};

const playTurn = () => {
  wait(1700);
  wait(1500);
};

it('asks for your move, your opponent’s, then yours, and starts again', () => {
  // Given the pile
  render(<CardPile />);

  // When three cards have had their turn on top
  const questions = [cardAt(0).question];
  for (let turn = 0; turn < 3; turn++) {
    playTurn();
    questions.push(cardAt(0).question);
  }

  // Then they came up in order, and the first is back on top
  expect(questions).toEqual([YOURS, OPPONENTS, YOURS, YOURS]);
  expect(cardAt(0).hasPieceOn('f3')).toBe(true);
});

it('plays the answer, then moves the card to the back still answered', () => {
  // Given a card just asked
  render(<CardPile />);
  expect(cardAt(0)).toMatchObject({ ticked: false, tucked: false });
  expect(cardAt(0).hasPieceOn('c3')).toBe(false);
  expect(cardAt(2).tucked).toBe(false);

  // When its time is up
  wait(1699);
  expect(cardAt(0).ticked).toBe(false);
  wait(1);

  // Then its move is played and ticked
  expect(cardAt(0).ticked).toBe(true);
  expect(cardAt(0).hasPieceOn('c3')).toBe(true);

  // And after a pause it goes to the back, with the next card asked
  wait(1500);
  expect(cardAt(2)).toMatchObject({ ticked: true, tucked: true });
  expect(cardAt(2).hasPieceOn('c3')).toBe(true);
  expect(cardAt(0)).toMatchObject({ question: OPPONENTS, ticked: false });
});

it('clears a card’s answer once the next one goes behind it', () => {
  // Given the first card at the back
  render(<CardPile />);
  playTurn();

  // When the second card joins it there
  playTurn();

  // Then the first is ready to be asked again
  expect(cardAt(1)).toMatchObject({ ticked: false, tucked: false });
  expect(cardAt(1).hasPieceOn('c3')).toBe(false);
});

it('stays on the first card, answered, with reduced motion', () => {
  // Given reduced motion
  setReducedMotion(true);
  render(<CardPile />);

  // When time passes
  wait(10_000);

  // Then nothing has moved
  expect(cardAt(0)).toMatchObject({ question: YOURS, ticked: true });
  expect(cardAt(0).hasPieceOn('c3')).toBe(true);
});
