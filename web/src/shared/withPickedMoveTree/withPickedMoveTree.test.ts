import { expect, it } from 'vitest';
import { OPENINGS } from '../readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { withPickedMoveTree } from './withPickedMoveTree';

it('adds the tree to the path', () => {
  expect(withPickedMoveTree('/sign-up', OPENINGS[0])).toBe(
    `/sign-up?tree=${OPENINGS[0].id}`,
  );
});

it('leaves the path alone without a tree', () => {
  expect(withPickedMoveTree('/sign-up', undefined)).toBe('/sign-up');
});
