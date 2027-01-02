import { expect, it } from 'vitest';
import { weighExercises } from './weighExercises';
import { buildExercise } from '../../../../shared/Exercise/Exercise.builder.test';
import { deriveExercises } from '../../../useExercises/elements/exerciseDeriver/elements/deriveExercises/deriveExercises';
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { move, rated } from '../../../../tests-shared/moveNode';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { Side } from '../../../../shared/Side/Side';
import { START_FEN } from '../../../../tests-shared/startPosition';

const startOf = (trees: CombinedMoveTrees, history: Exercise[] = []) => ({
  exercises: deriveExercises([trees]),
  pool: [],
  history,
});
const weightsOf = (
  trees: CombinedMoveTrees,
  pool: Exercise[],
  history?: Exercise[],
) =>
  weighExercises([trees], startOf(trees, history), pool).map(
    ({ weight }) => weight,
  );

const learningLines = {
  startFen: START_FEN,
  white: [
    rated(3, 'e4', move('e5', rated(1, 'Nf3'))),
    rated(4, 'd4', move('d5', rated(3, 'c4'))),
    rated(5, 'c4', move('c5', rated(5, 'Nc3'))),
  ],
  black: [],
};
const e4Line = buildExercise({ path: ['e4', 'e5', 'Nf3'] });
const d4Line = buildExercise({ path: ['d4', 'd5', 'c4'] });

it('weighs lines by their lowest own move', () => {
  // Given white lines at lowest levels 1 and 3 and a finished line, 58%
  // confident overall

  // When the two unfinished lines are weighed
  const weights = weightsOf(learningLines, [e4Line, d4Line]);

  // Then the shakier line weighs 2 to the other's 0.5, boosted 8.4% for low
  // confidence and by the root of the two unfinished lines
  const boost = 1.084 * Math.SQRT2;
  expect(weights).toEqual([
    expect.closeTo(2 * boost),
    expect.closeTo(0.5 * boost),
  ]);
});

it('holds back recent picks', () => {
  // Given the same lines, the e4 line last picked

  // When the two unfinished lines are weighed
  const weights = weightsOf(learningLines, [e4Line, d4Line], [e4Line]);

  // Then the e4 line is held back to 0.006 and the d4 line, of the same type,
  // to 0.6
  const boost = 1.084 * Math.SQRT2;
  expect(weights).toEqual([
    expect.closeTo(2 * boost * 0.006),
    expect.closeTo(0.5 * boost * 0.6),
  ]);
});

it('weighs splits by their lowest reply', () => {
  // Given finished white lines through splits whose lowest replies are 0 and
  // 1, 86% confident overall
  const trees = {
    startFen: START_FEN,
    white: [
      rated(
        5,
        'e4',
        rated(1, 'e5', rated(5, 'Nf3')),
        rated(0, 'c5', rated(5, 'Nf3')),
      ),
      rated(
        5,
        'd4',
        rated(1, 'd5', rated(5, 'c4')),
        rated(1, 'Nf6', rated(5, 'c4')),
      ),
    ],
    black: [],
  };
  const splitAt = (san: string) =>
    buildExercise({ type: 'split', path: [san] });

  // When the splits are weighed
  const weights = weightsOf(trees, [splitAt('e4'), splitAt('d4')]);

  // Then they weigh 2 and 1, boosted 17.2% for high confidence and by the
  // root of the two unfinished splits
  const boost = 1.172 * Math.SQRT2;
  expect(weights).toEqual([
    expect.closeTo(2 * boost),
    expect.closeTo(1 * boost),
  ]);
});

it('weighs own splits by their lowest own move', () => {
  // Given white playing 1.e4 at 1 or 1.d4 at 0, and 2.Nf3 at 1 or 2.Bc4 at 2
  // after 1.e4 e5
  const trees = {
    startFen: START_FEN,
    white: [
      rated(1, 'e4', move('e5', rated(1, 'Nf3'), rated(2, 'Bc4'))),
      rated(0, 'd4'),
    ],
    black: [],
  };
  const ownSplitAt = (path: string[]) =>
    buildExercise({ type: 'ownSplit', path });

  // When the own splits are weighed
  const [root, afterE5] = weightsOf(trees, [
    ownSplitAt([]),
    ownSplitAt(['e4', 'e5']),
  ]);

  // Then the root, with 1.d4 at 0, weighs twice the one after 1...e5
  expect(afterE5).toBeGreaterThan(0);
  expect(root).toBeCloseTo(2 * afterE5);
});

it('weighs other-colour lines by their lowest quizzed reply', () => {
  // Given finished white lines with lone black replies at 1 and 0, seen as
  // black, 54% confident overall
  const trees = {
    startFen: START_FEN,
    white: [
      rated(5, 'e4', rated(1, 'e5', rated(5, 'Nf3'))),
      rated(5, 'd4', rated(0, 'd5', rated(5, 'c4'))),
    ],
    black: [
      move('e4', rated(1, 'e5', move('Nf3'))),
      move('d4', rated(1, 'd5', move('c4'))),
    ],
  };
  const otherColour = (path: string[]) =>
    buildExercise({ type: 'otherColour', side: Side.White, path });

  // When the white tree's other-colour lines are weighed
  const weights = weightsOf(trees, [
    otherColour(['e4', 'e5', 'Nf3']),
    otherColour(['d4', 'd5', 'c4']),
  ]);

  // Then they weigh 1 and 2, boosted 10.8% for confidence and by the root of
  // the four unfinished other-colour lines
  const boost = 1.108 * 2;
  expect(weights).toEqual([
    expect.closeTo(1 * boost),
    expect.closeTo(2 * boost),
  ]);
});
