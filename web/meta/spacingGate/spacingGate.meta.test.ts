import { expect, it } from 'vitest';
import { straySizes } from './spacingGate';

it('every gap, margin, padding and text size comes from a variable', () => {
  expect(straySizes()).toEqual([]);
});
