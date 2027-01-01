import { expect, it } from 'vitest';
import { pickExercise } from './pickExercise';
import { always } from '../../tests-shared/always';
import { buildExercise } from '../../shared/Exercise/Exercise.builder.test';
import { deriveExercises } from '../useExercises/elements/exerciseDeriver/elements/deriveExercises/deriveExercises';
import type { Exercise } from '../../shared/Exercise/Exercise';
import { move, rated } from '../../tests-shared/moveNode';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { START_FEN } from '../../tests-shared/startPosition';

const startingSession = (
  trees: CombinedMoveTrees,
  history: Exercise[] = [],
) => ({
  exercises: deriveExercises([trees]).filter(({ type }) => type === 'line'),
  pool: [],
  history,
});
const pickFrom = (
  trees: CombinedMoveTrees,
  roll: number,
  history?: Exercise[],
) => pickExercise([trees], startingSession(trees, history), always(roll));

const finishedLines = {
  startFen: START_FEN,
  white: [
    rated(5, 'e4', move('e5', rated(5, 'Nf3'))),
    rated(5, 'd4', move('d5', rated(5, 'c4'))),
  ],
  black: [],
};
const kingPawnLine = buildExercise({ path: ['e4', 'e5', 'Nf3'] });
const queenPawnLine = buildExercise({ path: ['d4', 'd5', 'c4'] });

it('has nothing to pick from empty trees', () => {
  // Given empty white and black trees

  // When an exercise is picked
  const picked = pickFrom({ startFen: START_FEN, white: [], black: [] }, 0);

  // Then there is none
  expect(picked).toBeUndefined();
});

it('rolls for itself when not given a roll', () => {
  // Given a single new line
  const trees = { startFen: START_FEN, white: [move('d4')], black: [] };

  // When an exercise is picked without a roll
  const picked = pickExercise([trees], startingSession(trees));

  // Then that line is picked
  expect(picked?.exercise).toEqual(buildExercise({ path: ['d4'] }));
});

it('draws the first exercise for a roll inside its weight', () => {
  // Given two finished lines of equal weight

  // When an exercise is picked with a roll of a quarter
  const picked = pickFrom(finishedLines, 0.25);

  // Then the first line is picked
  expect(picked?.exercise).toEqual(kingPawnLine);
});

it('draws the next exercise for a roll on the boundary', () => {
  // Given two finished lines of equal weight

  // When an exercise is picked with a roll of a half
  const picked = pickFrom(finishedLines, 0.5);

  // Then the second line is picked
  expect(picked?.exercise).toEqual(queenPawnLine);
});

it('draws the last exercise for a roll at the very top', () => {
  // Given three finished lines of equal weight
  const trees = {
    startFen: START_FEN,
    white: [
      ...finishedLines.white,
      rated(5, 'c4', move('c5', rated(5, 'Nc3'))),
    ],
    black: [],
  };

  // When an exercise is picked with a roll of one
  const picked = pickFrom(trees, 1);

  // Then the third line is picked
  expect(picked?.exercise).toEqual(
    buildExercise({ path: ['c4', 'c5', 'Nc3'] }),
  );
});

it('revises only finished exercises', () => {
  // Given an unseen split ahead of a finished line
  const split = buildExercise({ type: 'split', path: ['e4'] });
  const session = {
    exercises: [
      { ...split, status: 'unseen' as const },
      { ...kingPawnLine, status: 'finished' as const },
    ],
    pool: [],
    history: [],
  };

  // When an exercise is picked with the lowest roll
  const picked = pickExercise([finishedLines], session, always(0));

  // Then the finished line is picked
  expect(picked?.exercise).toEqual(kingPawnLine);
});

it('revises finished exercises evenly but holds back recent ones', () => {
  // Given two finished lines, the e4 line last picked

  // When an exercise is picked with a roll of a tenth
  const picked = pickFrom(finishedLines, 0.1, [kingPawnLine]);

  // Then the e4 line, held back to 0.006 against 0.6, loses to the d4 line
  expect(picked?.exercise).toEqual(queenPawnLine);
});

it('picks only from the pool while there is something to learn', () => {
  // Given a finished line and a new one
  const trees = {
    startFen: START_FEN,
    white: [
      rated(5, 'e4', move('e5', rated(5, 'Nf3'))),
      move('d4', move('d5', move('c4'))),
    ],
    black: [],
  };

  // When an exercise is picked
  const picked = pickFrom(trees, 0);

  // Then the new line is picked, not the finished one
  expect(picked?.exercise).toEqual(queenPawnLine);
});

it('weighs the pool by level', () => {
  // Given a line at level 1 worth 2 and one at level 3 worth 0.5
  const trees = {
    startFen: START_FEN,
    white: [
      rated(3, 'e4', move('e5', rated(1, 'Nf3'))),
      rated(4, 'd4', move('d5', rated(3, 'c4'))),
    ],
    black: [],
  };

  // When an exercise is picked with a roll of three quarters
  const picked = pickFrom(trees, 0.75);

  // Then the line at level 1, with four fifths of the weight, is picked
  expect(picked?.exercise).toEqual(kingPawnLine);
});

it('records the pick and the pool in the session', () => {
  // Given a new line and a session with an earlier pick
  const trees = { startFen: START_FEN, white: [move('d4')], black: [] };
  const newLine = buildExercise({ path: ['d4'] });

  // When an exercise is picked
  const picked = pickFrom(trees, 0, [kingPawnLine]);

  // Then the session's pool holds the new line and its history ends with it
  expect(picked?.session).toEqual({
    exercises: deriveExercises([trees]),
    pool: [newLine],
    history: [kingPawnLine, newLine],
  });
});
