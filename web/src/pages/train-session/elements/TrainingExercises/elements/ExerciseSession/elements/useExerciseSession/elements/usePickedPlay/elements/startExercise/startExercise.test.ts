import { expect, it } from 'vitest';
import { startExercise } from './startExercise';
import { buildExercise } from '../../../../../../../../../../../../shared/Exercise/Exercise.builder.test';
import {
  move,
  rated,
} from '../../../../../../../../../../../../tests-shared/moveNode';
import {
  BLACK_FIRST_FEN,
  START_FEN,
} from '../../../../../../../../../../../../tests-shared/startPosition';

const RUY = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'];
const ruyLopezRated = ([e4, e5, Nf3, Nc6, Bb5]: number[]) => ({
  startFen: START_FEN,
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
  const play = startExercise([trees], buildExercise({ type, path: RUY }));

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
    startFen: START_FEN,
    white: [rated(5, 'e4', rated(2, 'e5'), move('c5')), move('d4')],
    black: [],
  };

  // When the exercise starts
  const play = startExercise([trees], buildExercise({ type, path }));

  // Then the learned move is asked for too
  expect(play.toPlay).toEqual(moves.map((san) => [...path, san]));
});

it('starts a line from its own start position', () => {
  // Given 2. Nf3 at 5 and 3. Bb5 at 2 from after 1. e4, beside a normal tree
  const afterE4 = {
    startFen: BLACK_FIRST_FEN,
    white: [move('e5', rated(5, 'Nf3', move('Nc6', rated(2, 'Bb5'))))],
    black: [],
  };
  const path = ['e5', 'Nf3', 'Nc6', 'Bb5'];
  const line = buildExercise({ startFen: BLACK_FIRST_FEN, path });

  // When the line starts
  const play = startExercise([ruyLopezRated([0, 0, 0, 0, 0]), afterE4], line);

  // Then it carries its start and asks from 3. Bb5, the first below 5
  expect(play).toEqual({
    type: 'line',
    side: 'white',
    startFen: BLACK_FIRST_FEN,
    toPlay: [path],
    done: [],
    missed: false,
  });
});
