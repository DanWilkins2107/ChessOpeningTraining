import { expect, it } from 'vitest';
import { newLines } from './newLines';
import { exercise } from '../../tests-shared/exercise';

const unlearntLines = ['a', 'b', 'c', 'd', 'e'].map((move) =>
  exercise('line', move),
);
const [a, b, c, d, e] = unlearntLines;
const always = (value: number) => () => value;

it('draws lines at 4 each until the work reaches 15', () => {
  // Given five unlearnt lines and 6 of active work

  // When new lines are drawn, always from the start of what's left
  const added = newLines(unlearntLines, 6, [], always(0));

  // Then three join, taking the work to 18
  expect(added).toEqual(
    [a, b, c].map((line) => ({ exercise: line, weight: 4 })),
  );
});

it('draws at random from what is left', () => {
  // Given three unlearnt lines and no active work

  // When new lines are drawn, always from the end of what's left
  const added = newLines([a, b, c], 0, [], always(0.99));

  // Then they join last first
  expect(added.map(({ exercise }) => exercise)).toEqual([c, b, a]);
});

it('draws nothing once the work reaches 15', () => {
  // Given an unlearnt line and 15 of active work

  // When new lines are drawn
  const added = newLines([a], 15, [], always(0));

  // Then none join
  expect(added).toEqual([]);
});

it('keeps lines started this session before drawing untouched ones', () => {
  // Given lines d and e were picked this session but are still unlearnt

  // When new lines are drawn with 6 of active work
  const added = newLines(unlearntLines, 6, [d, e], always(0));

  // Then d and e stay, and one untouched line tops the work up past 15
  expect(added.map(({ exercise }) => exercise)).toEqual([d, e, a]);
});

it('keeps lines started this session even with enough active work', () => {
  // Given line c was picked this session but is still unlearnt

  // When new lines are drawn with 15 of active work
  const added = newLines(unlearntLines, 15, [c], always(0));

  // Then c stays at 4 and no untouched line joins
  expect(added).toEqual([{ exercise: c, weight: 4 }]);
});
