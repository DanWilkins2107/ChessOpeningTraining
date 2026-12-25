import { expect, it } from 'vitest';
import { commentAt } from './commentAt';

const tree = [
  {
    san: 'e4',
    comment: 'Best by test',
    children: [{ san: 'e5', children: [] }],
  },
];

it.each([
  ['the comment on the last move of the line', ['e4'], 'Best by test'],
  ['nothing for a move without a comment', ['e4', 'e5'], ''],
  ['nothing at the start position', [], ''],
])('gives %s', (_, line, comment) => {
  expect(commentAt(tree, line)).toBe(comment);
});
