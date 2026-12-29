import { expect, it } from 'vitest';
import {
  move,
  rated,
} from '../../../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { lineMoves } from './lineMoves';

it('keeps only the line, dropping sidelines and later moves', () => {
  const tree = [
    move('d4'),
    move('e4', move('c5'), move('e5', move('Nf3', move('Nc6')))),
  ];

  expect(lineMoves(tree, ['e4', 'e5', 'Nf3'])).toEqual([
    move('e4', move('e5', move('Nf3'))),
  ]);
});

it('keeps the comments but not the confidence', () => {
  const tree = [{ ...rated(3, 'e4', move('e5')), comment: 'Best by test' }];

  expect(lineMoves(tree, ['e4', 'e5'])).toEqual([
    { ...move('e4', move('e5')), comment: 'Best by test' },
  ]);
});

it('ends the line with the moves after it, if given', () => {
  const later = [move('Nc6', move('Bc4')), move('d6')];
  const tree = [move('e4', move('c5'), move('e5', move('Nf3', ...later)))];

  expect(lineMoves(tree, ['e4', 'e5', 'Nf3'], later)).toEqual([
    move('e4', move('e5', move('Nf3', ...later))),
  ]);
});
