import type { ComponentProps } from 'react';
import type { Exercise } from '../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { Side } from '../../../shared/Side/Side';
import { move, rated } from '../../../tests-shared/moveNode';
import {
  BLACK_FIRST_FEN,
  START_FEN,
} from '../../../tests-shared/startPosition';
import type { ExerciseSession } from '../elements/TrainingExercises/elements/ExerciseSession/ExerciseSession';

type SessionExercises = Pick<
  ComponentProps<typeof ExerciseSession>,
  'trees' | 'exercises'
>;

type SessionExercise = Pick<Exercise, 'type' | 'path'>;

const sessionOf = (
  side: Side,
  startFen: string,
  tree: MoveNode[],
  exercises: SessionExercise[],
): SessionExercises => ({
  trees: [{ startFen, white: [], black: [], [side]: tree }],
  exercises: exercises.map((exercise) => ({
    ...exercise,
    side,
    startFen,
    status: 'active',
  })),
});

const singleLine = (...nodes: MoveNode[]): MoveNode[] =>
  nodes.reduceRight<MoveNode[]>(
    (children, node) => [{ ...node, children }],
    [],
  );

// The first two of White's moves are learnt, so play starts at 3. Bc4.
export const LINE = sessionOf(
  Side.White,
  START_FEN,
  singleLine(
    rated(5, 'e4'),
    move('e5'),
    rated(5, 'Nf3'),
    ...['Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3'].map((san) => move(san)),
  ),
  [
    {
      type: 'line',
      path: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3'],
    },
  ],
);

export const BLACK_LINE = sessionOf(
  Side.Black,
  BLACK_FIRST_FEN,
  singleLine(move('c5'), move('Nf3'), move('d6')),
  [{ type: 'line', path: ['c5', 'Nf3', 'd6'] }],
);

// White's first two moves are learnt, so play starts at 3. e5.
export const OTHER_COLOUR = sessionOf(
  Side.Black,
  START_FEN,
  singleLine(
    rated(2, 'e4'),
    move('c6'),
    rated(2, 'd4'),
    ...['d5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2'].map((san) => move(san)),
  ),
  [
    {
      type: 'otherColour',
      path: ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2'],
    },
  ],
);

const splitsSession = (...exercises: SessionExercise[]) =>
  sessionOf(
    Side.White,
    START_FEN,
    [
      move(
        'e4',
        move(
          'e5',
          move(
            'Nf3',
            move('Nc6', move('Bb5'), move('Bc4'), move('d4')),
            move('Nf6'),
            move('d6'),
          ),
        ),
      ),
    ],
    exercises,
  );

const SPLIT_EXERCISE: SessionExercise = {
  type: 'split',
  path: ['e4', 'e5', 'Nf3'],
};
const OWN_SPLIT_EXERCISE: SessionExercise = {
  type: 'ownSplit',
  path: ['e4', 'e5', 'Nf3', 'Nc6'],
};

export const SPLIT = splitsSession(SPLIT_EXERCISE);
export const OWN_SPLIT = splitsSession(OWN_SPLIT_EXERCISE);
export const BOTH_SPLITS = splitsSession(SPLIT_EXERCISE, OWN_SPLIT_EXERCISE);
