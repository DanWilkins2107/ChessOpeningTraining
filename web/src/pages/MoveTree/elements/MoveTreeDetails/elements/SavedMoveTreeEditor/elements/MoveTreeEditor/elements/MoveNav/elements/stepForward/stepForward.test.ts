import { expect, it } from 'vitest';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../../../tests-shared/editorState';
import { stepForward } from './stepForward';

it('steps forward along the walked line, not the main line', () => {
  // Given the c5 sideline was walked, then back to the start
  const atStart = editorState(ITALIAN, ['e4', 'c5'], 0);

  // When stepping forward twice
  const next = stepForward(stepForward(atStart));

  // Then the board is on the sideline's c5
  expect(next).toEqual(editorState(ITALIAN, ['e4', 'c5']));
});

it('steps forward onto the main line once the walked line runs out', () => {
  // Given the board on 1. e4, at the end of the walked line
  const onE4 = editorState(ITALIAN, ['e4']);

  // When stepping forward
  const next = stepForward(onE4);

  // Then it follows the first reply, e5
  expect(next).toEqual(editorState(ITALIAN, ['e4', 'e5']));
});

it('stays put stepping forward at the end of the tree', () => {
  const onNf3 = editorState(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(stepForward(onNf3)).toBe(onNf3);
});

it('steps forward onto the first move from an empty line', () => {
  expect(stepForward(editorState(ITALIAN, []))).toEqual(
    editorState(ITALIAN, ['e4']),
  );
});

it('stays put stepping forward from a line the tree does not have', () => {
  const offTree = editorState(ITALIAN, ['d4']);

  expect(stepForward(offTree)).toBe(offTree);
});
