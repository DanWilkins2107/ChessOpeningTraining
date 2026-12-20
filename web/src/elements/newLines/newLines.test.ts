import { expect, it } from 'vitest';
import { newLines } from './newLines';
import { exercise } from '../../tests-shared/exercise';
import { always } from '../../tests-shared/roll';

const unseenLines = ['a', 'b', 'c', 'd', 'e'].map((move) =>
  exercise('line', move),
);
const [a, b, c, d, e] = unseenLines;

it('draws lines at 4 each until the work reaches 15', () => {
  // Given five unseen lines and 6 of work in training

  // When new lines are drawn, always from the start of what's left
  const added = newLines(unseenLines, 6, [], always(0));

  // Then three join, taking the work to 18
  expect(added).toEqual(
    [a, b, c].map((line) => ({ exercise: line, weight: 4 })),
  );
});

it('draws at random from what is left', () => {
  // Given three unseen lines and nothing in training

  // When new lines are drawn, always from the end of what's left
  const added = newLines([a, b, c], 0, [], always(0.99));

  // Then they join last first
  expect(added.map(({ exercise }) => exercise)).toEqual([c, b, a]);
});

it('draws nothing once the work reaches 15', () => {
  // Given an unseen line and 15 of work in training

  // When new lines are drawn
  const added = newLines([a], 15, [], always(0));

  // Then none join
  expect(added).toEqual([]);
});

it('keeps lines tried this session before drawing fresh ones', () => {
  // Given lines d and e were picked this session but are still unseen

  // When new lines are drawn with 6 of work in training
  const added = newLines(unseenLines, 6, [d, e], always(0));

  // Then d and e stay, and one fresh line tops the work up past 15
  expect(added.map(({ exercise }) => exercise)).toEqual([d, e, a]);
});

it('keeps lines tried this session even with enough work in training', () => {
  // Given line c was picked this session but is still unseen

  // When new lines are drawn with 15 of work in training
  const added = newLines(unseenLines, 15, [c], always(0));

  // Then c stays at 4 and no fresh line joins
  expect(added).toEqual([{ exercise: c, weight: 4 }]);
});
