import { expect, it } from 'vitest';
import { ownSplitStatus } from './ownSplitStatus';
import { move, rated } from '../../../../../../tests-shared/moveNode';

it('is unseen when every line through it is unseen', () => {
  // Given a white own split after 1.e4 e5 with 1.e4 still at 0
  const tree = [move('e4', rated(2, 'e5', move('Nf3'), move('Bc4')))];

  // When its status is derived
  const status = ownSplitStatus('white', tree, ['e4', 'e5']);

  // Then it is unseen
  expect(status).toBe('unseen');
});

it('is active once the moves leading to it are seen', () => {
  // Given a white own split on the last move, after a learned 1.e4
  const tree = [rated(1, 'e4', move('e5', move('Nf3'), move('Bc4')))];

  // When its status is derived
  const status = ownSplitStatus('white', tree, ['e4', 'e5']);

  // Then it is active, as no line asks for its moves
  expect(status).toBe('active');
});

it('is active once one line is seen and an own move is below 5', () => {
  // Given a white own split after 1.e4 e5 where only 2.Nf3 is learned
  const tree = [rated(5, 'e4', rated(2, 'e5', rated(3, 'Nf3'), move('Bc4')))];

  // When its status is derived
  const status = ownSplitStatus('white', tree, ['e4', 'e5']);

  // Then it is active
  expect(status).toBe('active');
});

it('is finished when every own move there is at 5', () => {
  // Given a white own split after 1.e4 e5 with both moves at 5
  const tree = [
    rated(5, 'e4', rated(2, 'e5', rated(5, 'Nf3'), rated(5, 'Bc4'))),
  ];

  // When its status is derived
  const status = ownSplitStatus('white', tree, ['e4', 'e5']);

  // Then it is finished
  expect(status).toBe('finished');
});

it('reads a root own split from the first moves', () => {
  // Given a white tree with 1.e4 and 1.d4 both at 5
  const tree = [rated(5, 'e4', move('e5')), rated(5, 'd4', move('d5'))];

  // When the root own split's status is derived
  const status = ownSplitStatus('white', tree, []);

  // Then it is finished
  expect(status).toBe('finished');
});

it('only counts lines through the own split, not sibling lines', () => {
  // Given a white tree where 1.d4 is learned but the own split after
  // 1.e4 e5 is not
  const tree = [
    rated(5, 'd4', rated(2, 'd5', rated(5, 'c4'))),
    move(
      'e4',
      move(
        'e5',
        move('Nf3', move('Nc6', move('Bb5'))),
        move('Bc4', move('Nc6', move('Nf3'))),
      ),
    ),
  ];

  // When the own split's status is derived
  const status = ownSplitStatus('white', tree, ['e4', 'e5']);

  // Then it is unseen
  expect(status).toBe('unseen');
});

it('reads black own splits with the own max for black moves', () => {
  // Given a black own split after 1.d4 with both black replies at 5
  const tree = [move('d4', rated(5, 'Nf6', move('c4')), rated(5, 'd5'))];

  // When its status is derived for black
  const status = ownSplitStatus('black', tree, ['d4']);

  // Then it is finished
  expect(status).toBe('finished');
});

it('is unseen when the own split is missing from the tree', () => {
  // Given a tree without the own split's path
  const tree = [rated(5, 'd4')];

  // When the status of an own split after 1.e4 e5 is derived
  const status = ownSplitStatus('white', tree, ['e4', 'e5']);

  // Then it is unseen
  expect(status).toBe('unseen');
});
