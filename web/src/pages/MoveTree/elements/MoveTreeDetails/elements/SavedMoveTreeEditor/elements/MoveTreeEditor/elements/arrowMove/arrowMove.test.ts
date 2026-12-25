import { expect, it } from 'vitest';
import { arrowMove } from './arrowMove';
import { buildEngine } from '../../shared/Engine/Engine.builder.test';

const { lines } = buildEngine();

it.each([
  ['the best line when none is hovered', undefined, 0],
  ['the hovered line', 1, 1],
  ['the best line when the hovered one is gone', 99, 0],
])('follows %s', (_, hoveredLine, followed) => {
  expect(arrowMove(lines, hoveredLine)).toBe(lines[followed].moves[0]);
});

it('has no move without any lines', () => {
  expect(arrowMove([])).toBeUndefined();
});
