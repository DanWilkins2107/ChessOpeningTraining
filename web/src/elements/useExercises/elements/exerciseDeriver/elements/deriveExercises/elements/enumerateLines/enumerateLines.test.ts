import { expect, it } from 'vitest';
import { enumerateLines } from './enumerateLines';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { buildExercise } from '../../../../../../../../shared/Exercise/Exercise.builder.test';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../../../../../tests-shared/startPosition';

it('has no lines for an empty tree', () => {
  // Given an empty tree

  // When its lines are enumerated
  const found = enumerateLines('white', [], START_FEN);

  // Then there are none
  expect(found).toEqual([]);
});

it('makes a line exercise for every root-to-leaf path, in tree order', () => {
  // Given a white tree with sidelines
  const tree = [move('e4', move('e5', move('Nf3')), move('c5', move('Nf3')))];

  // When its lines are enumerated
  const found = enumerateLines('white', tree, START_FEN);

  // Then each path is a white line, main line first
  expect(found).toEqual([
    buildExercise({ type: 'line', path: ['e4', 'e5', 'Nf3'] }),
    buildExercise({ type: 'line', path: ['e4', 'c5', 'Nf3'] }),
  ]);
});

it('keeps a white line that is only the first move', () => {
  // Given a white tree that is just 1.e4
  const tree = [move('e4')];

  // When its lines are enumerated
  const found = enumerateLines('white', tree, START_FEN);

  // Then 1.e4 is a line, since white played it
  expect(found).toEqual([buildExercise({ type: 'line', path: ['e4'] })]);
});

it('drops lines whose own moves all have alternatives', () => {
  // Given a white tree where only 1.d4 is followed by another own move
  const tree = [move('e4'), move('d4', move('d5', move('c4')))];

  // When its lines are enumerated
  const found = enumerateLines('white', tree, START_FEN);

  // Then only the 1.d4 line is kept, for 2.c4
  expect(found).toEqual([
    buildExercise({ type: 'line', path: ['d4', 'd5', 'c4'] }),
  ]);
});

it('drops black paths with no black move', () => {
  // Given a black tree where one branch stops after white's first move
  const tree = [move('e4'), move('d4', move('Nf6'))];

  // When its lines are enumerated
  const found = enumerateLines('black', tree, START_FEN);

  // Then only the path black played in is a line
  expect(found).toEqual([
    buildExercise({ type: 'line', side: 'black', path: ['d4', 'Nf6'] }),
  ]);
});

it('drops paths with no own move when the opponent moves first', () => {
  // Given a white tree from after 1. e4, where one branch stops at black's move
  const tree = [move('c5'), move('e5', move('Nf3'))];

  // When its lines are enumerated
  const found = enumerateLines('white', tree, BLACK_FIRST_FEN);

  // Then only the path white played in is a line
  expect(found).toEqual([
    buildExercise({ startFen: BLACK_FIRST_FEN, path: ['e5', 'Nf3'] }),
  ]);
});
