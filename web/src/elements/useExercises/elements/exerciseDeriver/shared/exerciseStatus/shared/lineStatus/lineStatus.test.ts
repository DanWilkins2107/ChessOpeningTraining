import { expect, it } from 'vitest';
import { lineStatus } from './lineStatus';
import { move, rated } from '../../../../../../../../tests-shared/moveNode';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../../../tests-shared/startPosition';

it('is unseen when the last own move is at 0', () => {
  // Given a white line where only the first own move has been learned
  const tree = [rated(5, 'e4', rated(2, 'e5', move('Nf3')))];

  // When its status is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then it is unseen
  expect(status).toBe('unseen');
});

it('is finished when every own move is at 5', () => {
  // Given a white line with both own moves at 5 and the reply at 0
  const tree = [rated(5, 'e4', move('e5', rated(5, 'Nf3')))];

  // When its status is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then it is finished, since opponent moves don't count
  expect(status).toBe('finished');
});

it('is active when the last own move is learned but another is not at 5', () => {
  // Given a white line with an earlier own move below 5
  const tree = [rated(4, 'e4', move('e5', rated(5, 'Nf3')))];

  // When its status is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then it is active
  expect(status).toBe('active');
});

it('is active when the last own move is between 0 and 5', () => {
  // Given a white line whose last own move is at 1
  const tree = [rated(5, 'e4', move('e5', rated(1, 'Nf3')))];

  // When its status is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then it is active
  expect(status).toBe('active');
});

it('reads black own moves from the odd path indexes', () => {
  // Given a black line where black's moves are at 5 and white's are at 0
  const tree = [move('e4', rated(5, 'c5', move('Nf3', rated(5, 'd6'))))];

  // When its status is derived for black
  const status = lineStatus(
    'black',
    tree,
    ['e4', 'c5', 'Nf3', 'd6'],
    START_FEN,
  );

  // Then it is finished
  expect(status).toBe('finished');
});

it('ignores a high opponent move when the last own move is at 0', () => {
  // Given a black line whose last own move is at 0 after a rated white move
  const tree = [rated(2, 'e4', rated(3, 'c5', rated(2, 'Nf3', move('d6'))))];

  // When its status is derived for black
  const status = lineStatus(
    'black',
    tree,
    ['e4', 'c5', 'Nf3', 'd6'],
    START_FEN,
  );

  // Then it is unseen
  expect(status).toBe('unseen');
});

it('only follows the path, not sibling moves', () => {
  // Given a white tree where a sideline is learned but the path is not
  const tree = [
    rated(5, 'e4', move('e5', move('Nf3')), move('c5', rated(5, 'Nf3'))),
  ];

  // When the main line's status is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then the sideline's confidence is not used
  expect(status).toBe('unseen');
});

it('treats moves missing from the tree as 0', () => {
  // Given a tree that stops before the path does
  const tree = [rated(5, 'e4')];

  // When the status of a longer path is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then the missing own move makes it unseen
  expect(status).toBe('unseen');
});

it('skips own moves with alternatives', () => {
  // Given a white line ending on one of two own moves, both at 0
  const tree = [rated(5, 'e4', move('e5', move('Nf3'), move('Bc4')))];

  // When its status is derived
  const status = lineStatus('white', tree, ['e4', 'e5', 'Nf3'], START_FEN);

  // Then only 1.e4 counts
  expect(status).toBe('finished');
});

it('is finished when every own move has alternatives', () => {
  // Given a white tree that is only a choice of first moves
  const tree = [move('e4'), move('d4')];

  // When the status of one of them is derived
  const status = lineStatus('white', tree, ['e4'], START_FEN);

  // Then it is finished, as it asks nothing
  expect(status).toBe('finished');
});

it('reads own moves from the start FEN when black moves first', () => {
  // Given a black line from after 1. e4 with only black's move at 5
  const tree = [rated(5, 'e5', move('Nf3'))];

  // When its status is derived for black
  const status = lineStatus('black', tree, ['e5', 'Nf3'], BLACK_FIRST_FEN);

  // Then it is finished
  expect(status).toBe('finished');
});
