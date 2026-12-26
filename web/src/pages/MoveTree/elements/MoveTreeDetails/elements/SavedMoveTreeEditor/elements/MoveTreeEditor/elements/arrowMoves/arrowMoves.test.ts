import { expect, it } from 'vitest';
import { arrowMoves } from './arrowMoves';
import { buildEngine } from '../../shared/Engine/Engine.builder.test';

const { lines } = buildEngine();

it.each([
  ['every line when none is hovered', undefined, ['e4', 'd4']],
  ['only the hovered line', 1, ['d4']],
  ['every line when the hovered one is gone', 99, ['e4', 'd4']],
])('follows %s', (_, hoveredLine, moves) => {
  expect(arrowMoves(lines, hoveredLine)).toEqual(moves);
});
