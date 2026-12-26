import { expect, it } from 'vitest';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../../../tests-shared/editorState';
import { goToEnd } from './goToEnd';

it('goes to the end of the walked line, then on down the main line', () => {
  // Given the walked line 1. e4, back at the start
  const atStart = editorState(ITALIAN, ['e4'], 0);

  // When going to the end
  const next = goToEnd(atStart);

  // Then it is on 2. Nf3
  expect(next).toEqual(editorState(ITALIAN, ['e4', 'e5', 'Nf3']));
});
