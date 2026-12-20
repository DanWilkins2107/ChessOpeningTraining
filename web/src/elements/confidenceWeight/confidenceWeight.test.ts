import { expect, it } from 'vitest';
import { confidenceWeight } from './confidenceWeight';
import type { Exercise } from '../Exercise/Exercise';

const exercise = (type: Exercise['type']): Exercise => ({
  type,
  side: 'white',
  path: ['e4'],
});

it.each([
  ['line', 0, 1.2],
  ['line', 100, 1],
  ['split', 0, 1],
  ['split', 100, 1.2],
  ['ownSplit', 50, 1.1],
  ['otherColour', 25, 1.05],
] as const)(
  'weighs a %s when the repertoire is %i%% confident by %f',
  (type, repertoirePercent, weight) => {
    // Given an exercise of that type

    // When it is weighed with the repertoire at that confidence
    const result = confidenceWeight(exercise(type), repertoirePercent);

    // Then lines get up to 20% more while the repertoire is new, the rest as it is learnt
    expect(result).toBeCloseTo(weight);
  },
);
