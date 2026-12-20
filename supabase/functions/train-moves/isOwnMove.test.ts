import { expect, it } from 'vitest';
import {
  KEY_AFTER_E4,
  KEY_AT_START,
} from '../../tests/tests-shared/positionKeys';
import { isOwnMove } from './isOwnMove';

it.each([
  [KEY_AT_START, 'white', true],
  [KEY_AT_START, 'black', false],
  [KEY_AFTER_E4, 'white', false],
  [KEY_AFTER_E4, 'black', true],
] as const)('from %s, a %s user owns the move: %s', (position, side, own) => {
  expect(isOwnMove({ position, side })).toBe(own);
});
