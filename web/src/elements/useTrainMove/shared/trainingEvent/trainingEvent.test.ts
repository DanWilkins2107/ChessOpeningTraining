import { expect, it } from 'vitest';
import { Side } from '../../../../shared/Side/Side';
import { START_KEY } from '../../../../tests-shared/startPosition';
import { trainingEvent } from './trainingEvent';

const DAY = '2026-12-23';

it('keys the first move by the start position', () => {
  // Given 1. e4 answered right as white

  // When its event is built
  const event = trainingEvent(
    { side: Side.White, path: ['e4'], correct: true },
    'tree',
    DAY,
  );

  // Then it is played from the start position
  expect(event).toEqual({
    moveTreeId: 'tree',
    side: Side.White,
    path: ['e4'],
    correct: true,
    position: START_KEY,
    san: 'e4',
    day: DAY,
  });
});

it('keys a later move by the position it is played from', () => {
  // Given 1. e4 c6 answered wrong as black

  // When its event is built
  const event = trainingEvent(
    { side: Side.Black, path: ['e4', 'c6'], correct: false },
    'tree',
    DAY,
  );

  // Then c6 is played from the position after 1. e4, without the move counters
  expect(event).toMatchObject({
    position: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -',
    san: 'c6',
    correct: false,
  });
});

it.each([
  ['an empty path', [], 'A trained move needs a path'],
  ['an illegal move before the last', ['e5', 'c6'], 'e5 is illegal from'],
])('throws for %s', (_, path, message) => {
  // Given a path that names no legal move

  // When its event is built
  const build = () =>
    trainingEvent({ side: Side.White, path, correct: true }, 'tree', DAY);

  // Then it throws
  expect(build).toThrow(message);
});
