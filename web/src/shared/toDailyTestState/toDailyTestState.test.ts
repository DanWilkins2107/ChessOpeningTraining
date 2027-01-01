import { expect, it } from 'vitest';
import { toDailyTestState } from './toDailyTestState';

it.each([
  [
    'a test with no score as in progress',
    { line_index: 3, score: null },
    { status: 'in_progress', linesDone: 3 },
  ],
  [
    'a scored test as done, even at 0',
    { line_index: 10, score: 0 },
    { status: 'done', score: 0 },
  ],
])('reads %s', (_, test, state) => {
  expect(toDailyTestState(test)).toEqual(state);
});
