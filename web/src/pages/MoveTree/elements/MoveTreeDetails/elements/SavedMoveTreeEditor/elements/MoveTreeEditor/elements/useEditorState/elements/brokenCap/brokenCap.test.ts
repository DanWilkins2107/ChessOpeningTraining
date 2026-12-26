import { expect, it } from 'vitest';
import {
  leaves,
  longLine,
  move,
} from '../../../../../../../../../../../../tests-shared/moveNode';
import { brokenCap } from './brokenCap';

it.each([
  ['an empty tree', [], undefined],
  ['1000 lines', leaves(1000), undefined],
  ['1001 lines', leaves(1001), 'lines'],
  ['a 600-ply line', longLine(600), undefined],
  ['a 601-ply line', longLine(601), 'plies'],
  ['a tree over 512 KB', [move('a'.repeat(512 * 1024))], 'size'],
])('checks %s against the caps', (_, tree, cap) => {
  expect(brokenCap(tree)).toBe(cap);
});
