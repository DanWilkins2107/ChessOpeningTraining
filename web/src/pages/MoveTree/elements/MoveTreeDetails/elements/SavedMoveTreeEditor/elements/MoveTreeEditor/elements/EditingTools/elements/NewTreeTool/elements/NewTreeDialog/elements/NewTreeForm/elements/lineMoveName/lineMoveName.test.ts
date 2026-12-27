import { expect, it } from 'vitest';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../../../../../../../tests-shared/startPosition';
import { lineMoveName } from './lineMoveName';

it.each([
  [['e4'], '1. e4'],
  [['e4', 'e5'], '1... e5'],
  [['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'], '3. Bc4'],
  [['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'], '3... Bc5'],
])('names the last move of %j as %s', (line, name) => {
  expect(lineMoveName(line)).toBe(name);
});

it('numbers the move on from a start FEN', () => {
  expect(lineMoveName(['Nf6'], BLACK_MOVE_4_FEN)).toBe('4... Nf6');
  expect(lineMoveName(['Nf6', 'd4'], BLACK_MOVE_4_FEN)).toBe('5. d4');
});
