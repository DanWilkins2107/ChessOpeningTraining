import { expect, it } from 'vitest';
import { startExercise } from './startExercise';
import { buildExercise } from '../../shared/Exercise/Exercise.builder.test';
import { move, rated } from '../../tests-shared/moveNode';

const RUY = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'];
const ruyLopezRated = ([e4, e5, Nf3, Nc6, Bb5]: number[]) => ({
  white: [
    rated(
      e4,
      'e4',
      rated(e5, 'e5', rated(Nf3, 'Nf3', rated(Nc6, 'Nc6', rated(Bb5, 'Bb5')))),
    ),
  ],
  black: [],
});

it.each([
  ['line', 'the first below 5', [5, 0, 4, 0, 5], ['Nf3', 'Bb5']],
  [
    'line',
    'the first when all are at 5',
    [5, 0, 5, 0, 5],
    ['e4', 'Nf3', 'Bb5'],
  ],
  ['otherColour', 'the first below 2', [0, 2, 0, 1, 0], ['Nc6']],
  [
    'otherColour',
    'the first when all are at 2',
    [0, 2, 0, 2, 0],
    ['e5', 'Nc6'],
  ],
] as const)('starts a %s exercise at %s', (type, _, confidences, expected) => {
  // Given a white line with those confidences and no alternatives
  const trees = ruyLopezRated([...confidences]);

  // When the exercise starts
  const play = startExercise(trees, buildExercise({ type, path: RUY }));

  // Then it asks for the player's moves from there to their last
  expect(play.toPlay.map((path) => path.at(-1))).toEqual(expected);
});

it.each([
  { type: 'split' as const, path: ['e4'], moves: ['e5', 'c5'] },
  { type: 'ownSplit' as const, path: [], moves: ['e4', 'd4'] },
])('asks for every move of a $type', ({ type, path, moves }) => {
  // Given a white tree with a split on 1.e4 and an own split on the first
  // move, each with its first move learned
  const trees = {
    white: [rated(5, 'e4', rated(2, 'e5'), move('c5')), move('d4')],
    black: [],
  };

  // When the exercise starts
  const play = startExercise(trees, buildExercise({ type, path }));

  // Then the learned move is asked for too
  expect(play.toPlay).toEqual(moves.map((san) => [...path, san]));
});
