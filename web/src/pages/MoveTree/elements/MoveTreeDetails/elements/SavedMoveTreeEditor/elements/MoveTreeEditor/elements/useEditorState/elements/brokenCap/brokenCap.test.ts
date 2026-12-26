import { expect, it } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';
import {
  leaves,
  move,
} from '../../../../../../../../../../../../tests-shared/moveNode';
import { brokenCap } from './brokenCap';

const line = (plies: number) =>
  Array.from({ length: plies }).reduce<MoveNode[]>(
    (children) => [move('e4', ...children)],
    [],
  );

it.each([
  ['an empty tree', [], undefined],
  ['1000 lines', leaves(1000), undefined],
  ['1001 lines', leaves(1001), 'lines'],
  ['a 600-ply line', line(600), undefined],
  ['a 601-ply line', line(601), 'plies'],
  ['a tree over 512 KB', [move('a'.repeat(512 * 1024))], 'size'],
])('checks %s against the caps', (_, tree, cap) => {
  expect(brokenCap(tree)).toBe(cap);
});
