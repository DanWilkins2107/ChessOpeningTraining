import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../../../tests-shared/editorState';
import { deleteCurrentMove } from './deleteCurrentMove';

it('deletes the current move and everything after it, stepping back to its parent', () => {
  // Given 1. e4 e5 2. Nf3, back on 1... e5
  const onE5 = editorState(ITALIAN, ['e4', 'e5', 'Nf3'], 2);

  // When it is deleted
  const next = deleteCurrentMove(onE5);

  // Then e5 and Nf3 are gone, the sideline stays, and the board is on e4
  expect(next).toEqual(editorState([move('e4', move('c5'))], ['e4']));
});

it('deletes the first move, leaving the board at the start', () => {
  const onE4 = editorState(ITALIAN, ['e4']);

  expect(deleteCurrentMove(onE4)).toEqual(editorState([], []));
});

it('deletes nothing at the start', () => {
  const atStart = editorState(ITALIAN, ['e4', 'e5'], 0);

  expect(deleteCurrentMove(atStart)).toBe(atStart);
});
