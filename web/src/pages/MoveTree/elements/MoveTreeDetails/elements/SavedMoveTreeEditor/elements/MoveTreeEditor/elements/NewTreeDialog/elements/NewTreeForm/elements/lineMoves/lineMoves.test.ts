import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../tests-shared/moveNode';
import { lineMoves } from './lineMoves';

it('nests each move under the one before it', () => {
  expect(lineMoves(['e4', 'e5', 'Nf3'])).toEqual([
    move('e4', move('e5', move('Nf3'))),
  ]);
});
