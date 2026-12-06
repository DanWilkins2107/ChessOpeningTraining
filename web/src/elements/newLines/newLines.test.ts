import { expect, it } from 'vitest';
import { newLines } from './newLines';
import { always } from '../../tests-shared/roll';

it('draws lines at 4 each until the work reaches 15', () => {
  // Given five unseen lines and 6 of active work

  // When new lines are drawn, always from the start of what's left
  const added = newLines(['a', 'b', 'c', 'd', 'e'], 6, always(0));

  // Then three join, taking the work to 18
  expect(added).toEqual(
    ['a', 'b', 'c'].map((exercise) => ({ exercise, weight: 4 })),
  );
});

it('draws at random from what is left', () => {
  // Given three unseen lines and no active work

  // When new lines are drawn, always from the end of what's left
  const added = newLines(['a', 'b', 'c'], 0, always(0.99));

  // Then they join last first
  expect(added.map(({ exercise }) => exercise)).toEqual(['c', 'b', 'a']);
});

it('draws nothing once the work reaches 15', () => {
  // Given an unseen line and 15 of active work

  // When new lines are drawn
  const added = newLines(['a'], 15, always(0));

  // Then none join
  expect(added).toEqual([]);
});
