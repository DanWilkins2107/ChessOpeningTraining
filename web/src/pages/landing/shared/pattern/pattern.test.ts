import { expect, it } from 'vitest';
import { pattern } from './pattern';

it('identifies the lesson and move when a line is illegal', () => {
  const start = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  expect(() =>
    pattern({
      name: 'Learn Openings',
      text: 'Take the centre.',
      fen: start,
      moves: ['e4', 'd4'],
      attackedSquares: ['e5'],
    }),
  ).toThrow('Invalid move d4 in Learn Openings');
});
