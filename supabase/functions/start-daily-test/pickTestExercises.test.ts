import { expect, it } from 'vitest';
import type { Exercise } from '../../../web/src/shared/Exercise/Exercise';
import { Side } from '../../../web/src/shared/Side/Side';
import { pickTestExercises } from './pickTestExercises';

const exercises = (count: number, type: Exercise['type'] = 'line') =>
  Array.from({ length: count }, (_, index) => ({
    type,
    side: Side.White,
    startFen: 'start',
    path: [`${type} ${index}`],
  }));

const namesOf = (picked: Exercise[]) => picked.map(({ path }) => path[0]);

// A fixed Lehmer sequence, so the odds below come out the same on every run.
const seededRandom = () => {
  let seed = 1;
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
};

it('picks ten different exercises when there are enough', () => {
  const picked = pickTestExercises(exercises(30));

  expect(new Set(namesOf(picked)).size).toBe(10);
});

it('repeats only once every exercise is used', () => {
  // Given 4 exercises
  const four = exercises(4);

  // When ten are picked
  const picked = namesOf(pickTestExercises(four));

  // Then each round of four holds them all
  expect(picked).toHaveLength(10);
  expect(picked.slice(0, 4).sort()).toEqual(namesOf(four).sort());
  expect(picked.slice(4, 8).sort()).toEqual(namesOf(four).sort());
});

it('picks nothing when there are no exercises', () => {
  expect(pickTestExercises([])).toEqual([]);
});

it.each(['split', 'ownSplit', 'otherColour'] as const)(
  'is twice as likely to pick a line as a %s',
  (type) => {
    // Given one line and one of the other type
    const pair = [...exercises(1, 'line'), ...exercises(1, type)];
    const random = seededRandom();

    // When many tests are picked
    const tests = Array.from({ length: 10_000 }, () =>
      pickTestExercises(pair, random),
    );

    // Then the line comes first two times in three
    const lineFirst = tests.filter(([first]) => first.type === 'line').length;
    expect(Math.abs(lineFirst / tests.length - 2 / 3)).toBeLessThan(0.02);
  },
);
