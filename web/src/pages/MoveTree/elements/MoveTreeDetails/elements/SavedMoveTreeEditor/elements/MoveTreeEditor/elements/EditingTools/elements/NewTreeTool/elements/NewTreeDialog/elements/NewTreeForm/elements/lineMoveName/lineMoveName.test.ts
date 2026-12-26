import { expect, it } from 'vitest';
import { lineMoveName } from './lineMoveName';

it.each([
  [['e4'], '1. e4'],
  [['e4', 'e5'], '1... e5'],
  [['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'], '3. Bc4'],
  [['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5'], '3... Bc5'],
])('names the last move of %j as %s', (line, name) => {
  expect(lineMoveName(line)).toBe(name);
});
