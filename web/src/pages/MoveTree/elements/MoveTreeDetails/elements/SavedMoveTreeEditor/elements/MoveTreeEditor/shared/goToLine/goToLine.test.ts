import { expect, it } from 'vitest';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { goToLine } from './goToLine';

it('jumps to a move off the walked line, which becomes the walked line', () => {
  const onNf3 = editorState(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(goToLine(onNf3, ['e4', 'c5'])).toEqual(
    editorState(ITALIAN, ['e4', 'c5']),
  );
});

it('jumps back along the walked line, keeping the line to come back along', () => {
  const onNf3 = editorState(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(goToLine(onNf3, ['e4'])).toEqual(
    editorState(ITALIAN, ['e4', 'e5', 'Nf3'], 1),
  );
});
