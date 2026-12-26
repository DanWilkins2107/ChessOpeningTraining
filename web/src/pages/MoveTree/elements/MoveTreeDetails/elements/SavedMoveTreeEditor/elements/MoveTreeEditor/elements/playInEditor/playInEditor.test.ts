import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { playInEditor } from './playInEditor';

it('plays a move into an empty tree and moves onto it', () => {
  // Given an empty tree at the start

  // When e4 is played
  const next = playInEditor(editorState([], []), 'e4');

  // Then the tree holds e4 and the board is on it
  expect(next).toEqual(editorState([move('e4')], ['e4']));
});

it('ignores an illegal move', () => {
  // Given an empty tree at the start
  const start = editorState([], []);

  // When an illegal move is played
  const next = playInEditor(start, 'e5');

  // Then nothing changes
  expect(next).toBe(start);
});

it('adds a sideline when a different move is played after going back', () => {
  // Given 1. e4 e5 2. Nf3, back on 1. e4
  const onE4 = editorState(ITALIAN, ['e4', 'e5', 'Nf3'], 1);

  // When d5 is played
  const next = playInEditor(onE4, 'd5');

  // Then d5 joins the tree after c5, and the walked line is now e4 d5
  expect(next).toEqual(
    editorState(
      [move('e4', move('e5', move('Nf3')), move('c5'), move('d5'))],
      ['e4', 'd5'],
    ),
  );
});

it('keeps the walked line when the move played is the next one on it', () => {
  // Given 1. e4 e5 2. Nf3, back on 1. e4
  const onE4 = editorState(ITALIAN, ['e4', 'e5', 'Nf3'], 1);

  // When e5 is played again
  const next = playInEditor(onE4, 'e5');

  // Then forward still leads on to Nf3
  expect(next).toEqual(editorState(ITALIAN, ['e4', 'e5', 'Nf3'], 2));
});
