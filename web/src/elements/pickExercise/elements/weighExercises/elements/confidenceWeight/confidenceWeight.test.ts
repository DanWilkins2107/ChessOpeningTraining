import { expect, it } from 'vitest';
import { confidenceWeight } from './confidenceWeight';
import { buildExercise } from '../../../../../../shared/Exercise/Exercise.builder.test';

it.each([
  ['line', 0, 1.2],
  ['line', 100, 1],
  ['split', 0, 1],
  ['split', 100, 1.2],
  ['ownSplit', 50, 1.1],
  ['otherColour', 25, 1.05],
] as const)(
  'weighs a %s when the move trees are %i%% confident by %f',
  (type, moveTreesConfidencePercent, weight) => {
    // Given an exercise of that type

    // When it is weighed with the move trees at that confidence
    const result = confidenceWeight(
      buildExercise({ type }),
      moveTreesConfidencePercent,
    );

    // Then lines get up to 20% more while the move trees are new, the rest as they are learnt
    expect(result).toBeCloseTo(weight);
  },
);
