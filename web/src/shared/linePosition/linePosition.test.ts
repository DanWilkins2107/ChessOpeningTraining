import { expect, it } from 'vitest';
import { BLACK_FIRST_FEN } from '../../tests-shared/startPosition';
import { linePosition } from './linePosition';

it('gives the start position for an empty line', async () => {
  expect(await linePosition([])).toBe(
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  );
});

it('gives the position after the line is played', async () => {
  expect(await linePosition(['e4', 'e5', 'Nf3'])).toBe(
    'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
  );
});

it('is already settled, so the board reads it without suspending', () => {
  expect(linePosition(['e4'])).toMatchObject({
    status: 'fulfilled',
    value: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
  });
});

it('plays the line from the start FEN when there is one', async () => {
  expect(await linePosition(['c5'], BLACK_FIRST_FEN)).toBe(
    'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2',
  );
});
