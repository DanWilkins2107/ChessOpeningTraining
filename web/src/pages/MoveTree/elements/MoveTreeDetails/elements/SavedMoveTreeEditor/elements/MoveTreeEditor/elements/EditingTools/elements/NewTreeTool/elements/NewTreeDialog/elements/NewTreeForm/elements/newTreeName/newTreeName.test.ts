import { expect, it } from 'vitest';
import { newTreeName } from './newTreeName';

it('names the tree and the move', () => {
  expect(newTreeName('Italian Game', '3. Bc4')).toBe('Italian Game: 3. Bc4');
});

it('shortens a long tree name to fit 100 characters, keeping the move', () => {
  expect(newTreeName('a'.repeat(100), '3. Bc4')).toBe(
    `${'a'.repeat(92)}: 3. Bc4`,
  );
});
