import { expect, it } from 'vitest';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { currentLine } from './currentLine';

it('gives the walked line as far as the board is along it', () => {
  expect(currentLine(editorState(ITALIAN, ['e4', 'e5', 'Nf3'], 2))).toEqual([
    'e4',
    'e5',
  ]);
});
