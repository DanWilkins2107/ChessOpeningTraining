import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { PIECES } from '../../../../../../shared/pieces/pieces.constants';
import { wait } from '../../../../../../tests-shared/playBoard';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { CardPile } from './CardPile';

const YOURS = 'What’s your move in this position?';
const OPPONENTS = 'What’s your opponent’s move in this position?';

let requestedImages: HTMLImageElement[];

beforeEach(() => {
  vi.useFakeTimers();
  requestedImages = [];
  // mock-reason: jsdom loads no images, so the tests say when each one arrives.
  vi.stubGlobal('Image', function () {
    const image = document.createElement('img');
    requestedImages.push(image);
    return image;
  });
  setReducedMotion(false);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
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

const settleImages = (
  images: HTMLImageElement[],
  how: 'load' | 'error' = 'load',
) => act(async () => images.forEach((image) => fireEvent[how](image)));

const renderWithPiecesLoaded = async () => {
  render(<CardPile />);
  await settleImages(requestedImages);
};

const boardsShown = () =>
  document.querySelector('.card-pile')!.getAttribute('data-ready') === 'true';

const skeletons = () => document.querySelectorAll('.skeleton').length;

const playTurn = () => {
  wait(1700);
  wait(1500);
};

it('shows skeletons until every piece has loaded, then the boards', async () => {
  // Given the pile, with every piece image on its way
  render(<CardPile />);
  expect(requestedImages.map((image) => image.getAttribute('src'))).toEqual(
    Object.values(PIECES).map(({ image }) => image),
  );

  // When all but one have loaded
  await settleImages(requestedImages.slice(1));

  // Then each card still shows a skeleton
  expect(boardsShown()).toBe(false);
  expect(skeletons()).toBe(3);

  // And the last one brings in the boards
  await settleImages(requestedImages.slice(0, 1));
  expect(boardsShown()).toBe(true);
  expect(skeletons()).toBe(0);
});

it('shows the boards when an image fails to load', async () => {
  // Given the pile
  render(<CardPile />);

  // When one image fails and the rest load
  await settleImages(requestedImages.slice(0, 1), 'error');
  await settleImages(requestedImages.slice(1));

  // Then the boards show anyway
  expect(boardsShown()).toBe(true);
});

it('stops waiting for the pieces after 4 seconds', () => {
  // Given images that never arrive
  render(<CardPile />);

  // When just under 4 seconds pass
  wait(3999);

  // Then the first card hasn't been answered behind its skeleton
  expect(boardsShown()).toBe(false);
  expect(cardAt(0)).toMatchObject({ question: YOURS, ticked: false });

  // And at 4 seconds the boards show
  wait(1);
  expect(boardsShown()).toBe(true);
});

it('asks for your move, your opponent’s, then yours, and starts again', async () => {
  // Given the pile
  await renderWithPiecesLoaded();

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

it('plays the answer, then moves the card to the back still answered', async () => {
  // Given a card just asked
  await renderWithPiecesLoaded();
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

it('clears a card’s answer once the next one goes behind it', async () => {
  // Given the first card at the back
  await renderWithPiecesLoaded();
  playTurn();

  // When the second card joins it there
  playTurn();

  // Then the first is ready to be asked again
  expect(cardAt(1)).toMatchObject({ ticked: false, tucked: false });
  expect(cardAt(1).hasPieceOn('c3')).toBe(false);
});

it('stays on the first card, answered, with reduced motion', async () => {
  // Given reduced motion
  setReducedMotion(true);
  await renderWithPiecesLoaded();

  // When time passes
  wait(10_000);

  // Then nothing has moved
  expect(cardAt(0)).toMatchObject({ question: YOURS, ticked: true });
  expect(cardAt(0).hasPieceOn('c3')).toBe(true);
});
