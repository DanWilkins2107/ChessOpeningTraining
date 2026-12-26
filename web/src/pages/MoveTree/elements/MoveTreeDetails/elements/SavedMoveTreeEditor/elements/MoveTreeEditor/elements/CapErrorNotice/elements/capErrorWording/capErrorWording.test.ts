import { expect, it } from 'vitest';
import { capErrorWording } from './capErrorWording';

const NEW_TREE = 'Create a new move tree to add more.';

it.each([
  [
    'Moves can have at most 1000 lines',
    { title: 'A move tree can have at most 1000 lines', advice: NEW_TREE },
  ],
  [
    'A line can be at most 600 plies',
    { title: 'A line can be at most 300 moves long' },
  ],
  [
    'Moves must be an array of at most 512 KB',
    { title: 'This move tree is full', advice: NEW_TREE },
  ],
  ['Some newer cap', { title: 'Some newer cap' }],
])('words "%s" for the app', (message, wording) => {
  expect(capErrorWording(message)).toEqual(wording);
});
